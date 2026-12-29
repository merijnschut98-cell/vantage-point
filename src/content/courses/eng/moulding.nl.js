// eng.moulding (NL): Spuitgieten: de machine, cyclustijd, materialen, fouten, procesvenster, matrijzen.
export default {
  lessons: [
    {
      id: 'eng.moulding.machine',
      gist: 'Een spuitgietmachine heeft een spuitunit die smelt en een sluitunit die de matrijs dichthoudt; te weinig sluitkracht geeft braam.',
      film: 'eng.moulding.machine',
      figure: 'eng.moulding.screw',
      title: 'De spuitgietmachine',
      pre: [
        {
          q: 'Iemand noemt een spuitgietmachine “een 250-tonner”. Waar slaan die 250 ton op?',
          options: ['Het gewicht van de machine', 'De meeste kunststof die hij in één keer kan inspuiten, in kilo', 'De kracht die de matrijs dichthoudt', 'De druk waarmee de kunststof wordt ingespoten'],
          answer: 'De kracht die de matrijs dichthoudt',
          why: 'Machines worden ingedeeld op sluitkracht: de kracht die de twee helften van de matrijs dichthoudt tegen de druk van de gesmolten kunststof.',
        },
      ],
      parts: [
        {
          id: 'halves',
          title: 'Twee helften: spuiten en sluiten',
          teach: [
            'Een spuitgietmachine, op de vloer gewoon “de pers”, maakt kunststof producten door gesmolten kunststof in een stalen matrijs (de mal) te spuiten en te laten stollen. Hij heeft twee helften.\n\nDe spuitunit smelt de kunststof. Korrels, kunststof zo groot als rijstkorrels, vallen uit de trechter bovenop in de cilinder: een stalen buis met verwarmingsbanden eromheen. Daarin draait de schroef, een dikke stalen vijzel zoals in een gehaktmolen, die de kunststof smelt, mengt en naar voren duwt.',
            'De sluitunit houdt de matrijs vast: een stalen blok waarin de vorm van het product is uitgefreesd, in twee helften. De ene helft zit op de vaste plaat, een dikke stalen plaat. De andere zit op de bewegende plaat, die over vier geleidekolommen schuift: dikke stalen kolommen op de hoeken.\n\nHet is dus een grote, nauwkeurige pers met aan één kant een verwarmde injectiespuit. Oudere hydraulische persen sissen en brommen; moderne elektrische zoemen vooral.',
          ],
          why: [
            'Kunststof moet eerst vloeibaar worden en daarna in een gesloten mal weer vast. De schroef en de verwarmingsbanden smelten de kunststof in de spuitunit, de matrijs geeft het product zijn vorm: twee aparte klussen.',
            'De smelt perst met hoge druk tegen de matrijs en wil de helften uit elkaar duwen. Daarom is de sluitunit een zware pers met vier stevige kolommen, die de bewegende plaat recht en de matrijs dicht houden.',
          ],
          simpler: [
            'Denk aan een lijmpistool. Een stokje lijm smelt in het pistool, en als je de trekker indrukt, perst de hete lijm door de punt. Een spuitgietmachine doet hetzelfde met korrels, en spuit de smelt in een stalen mal.',
            'Denk aan een wafelijzer. Je klapt het dicht en houdt het dicht terwijl het beslag zich door het ijzer verspreidt. Duwt het beslag te hard, dan lekt het langs de rand. De sluitunit houdt de matrijs op dezelfde manier dicht.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'shot',
          title: 'Eén cyclus: het shot',
          teach: [
            'Eén cyclus, een shot, heeft zes stappen. De matrijs sluit. De schroef schuift als een zuiger naar voren en duwt de smelt, de gesmolten kunststof, via het aanspuitpunt, een kleine opening, de holte in: de productvormige ruimte (inspuiten). Daarna blijft hij drukken om kunststof na te persen terwijl het product krimpt (nadruk), tot het aanspuitpunt bevriest: de kunststof daarin stolt.\n\nHet product koelt terwijl de schroef terugdraait en het volgende shot doseert, afmeet. De matrijs gaat open, uitwerppennen (stalen staafjes) duwen het product eruit. En opnieuw.',
          ],
          why: [
            'Kunststof krimpt bij het afkoelen, en bij het aanspuitpunt vriest het eerst dicht. Tot dat moment perst de schroef smelt na om de krimp op te vullen; daarna kan er niets meer de holte in of uit.',
          ],
          simpler: [
            'Denk aan een kaars die je giet. De was is heet en vloeibaar, en terwijl de was afkoelt, zakt ze in en ontstaat er een kuiltje rond het lontje. Giet je er nog wat bij, dan blijft het oppervlak vol.',
          ],
          ask: ['r1', 'r2', 'c1'],
        },
        {
          id: 'force',
          title: 'Sluitkracht en braam',
          teach: [
            'Machines worden ingedeeld op sluitkracht in ton: de kracht die de helften dichthoudt. De smelt drukt ze met honderden bar uit elkaar; 1 bar is ongeveer 1 kg per cm², dus 400 bar op 1 cm² is 0,4 ton.\n\nVuistregel: meestal 0,3 tot 0,6 ton per cm² geprojecteerd oppervlak, de schaduw van het product gezien vanuit de persrichting, afhankelijk van de kunststof. Te weinig kracht en de matrijs gaat een haarbreed open op de deellijn, waar de helften op elkaar sluiten: de kunststof lekt eruit als braam, een dun vliesje.',
          ],
          why: [
            'De smelt drukt in de holte met honderden bar op elke vierkante centimeter. Dat is samen een kracht die de matrijshelften uit elkaar duwt, en pas als de sluitkracht groter is, blijft de deellijn dicht.',
          ],
          simpler: [
            'Denk aan een pan met stomende soep. Ligt er een licht deksel op, dan tilt de stoom het op en sist het langs de rand. Een zwaar deksel blijft dicht. Zo houdt sluitkracht de matrijs dicht tegen de druk van binnen.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'planning',
          title: 'Welke matrijs op welke pers',
          teach: [
            'De matrijs is het dure, productspecifieke deel; de machine is generiek. Eén pers draait veel matrijzen, dus een spuitgieterij plant met twee lijsten: welke tonnage (sluitkracht) en maat elke pers heeft, en welke matrijs past op welke persen. Een matrijs die maar op één pers past, maakt die pers een knelpunt.\n\nEngineers discussiëren over de match: een te grote pers kost energie en een hoger uurtarief, een te kleine geeft braam. Een goede vraag: “Op welke persen is deze matrijs vrijgegeven (goedgekeurd), en waarom?”',
          ],
          why: [
            'Een matrijs is voor één product gemaakt en past alleen op persen met de juiste maat en kracht. Een pers draait veel matrijzen, dus die lijst bepaalt waar een order kan draaien en waar die moet wachten.',
          ],
          simpler: [
            'Denk aan een treinstation met perrons. Een lange trein past maar op sommige perrons. Staan er veel lange treinen te wachten, dan wordt dat perron het knelpunt, ook als de andere perrons leeg zijn.',
          ],
          ask: ['r5'],
        },
        {
          id: 'housing',
          title: 'Een ABS-behuizing',
          example: {
            kind: 'worked',
            text: 'Een behuizing heeft een geprojecteerd oppervlak van 15 × 20 cm = 300 cm². Het is ABS, een stijve kunststof voor behuizingen, met normale wanddiktes, dus de engineer rekent met 0,4 ton per cm²: 300 × 0,4 = 120 ton.\n\nEen matrijs met 2 holtes, dus twee producten per shot, verdubbelt het oppervlak naar 600 cm², dus 240 ton. Met 10 tot 20% marge gaat de matrijs op een pers van 280 of 300 ton, niet op de 200-tonner die toevallig vrij is.',
          },
          film: true,
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “Die matrijs geeft braam op de 200-tonner. Zet hem op de 300, hij heeft die tonnage nodig.”',
      recall: [
        {
          q: 'De ene matrijs maakt een vierkante fotolijst, de andere een dicht vierkant deksel met dezelfde buitenmaat, kunststof en wanddikte. De lijst is niet meer dan een smalle rand rond een groot gat. Hoe verhouden de sluitkrachten die ze nodig hebben zich tot elkaar?',
          options: ['Gelijk: de buitenmaat is hetzelfde, dus beide werpen dezelfde schaduw in de pers', 'Minder voor de lijst: die is veel lichter, en het gewicht bepaalt de kracht', 'Meer voor de lijst: de smelt duwt ook zijwaarts tegen de extra binnenranden', 'Minder voor de lijst: in de opening duwt geen smelt, daar raakt staal op staal'],
          answer: 'Minder voor de lijst: in de opening duwt geen smelt, daar raakt staal op staal',
          why: 'Het gaat om het oppervlak waarop de smelt in de persrichting drukt. In de opening raken de twee stalen helften elkaar, dus daar duwt geen smelt ze uit elkaar, en wanden die zijwaarts worden geduwd openen de matrijs niet.',
        },
        {
          q: 'Een spuitgietpers spuit gesmolten kunststof in een matrijs. Is die bijna vol, dan begint de nadruk. Wat gebeurt er dan?',
          hint: 'Wat doet kunststof als hij in de matrijs afkoelt, en wat moet de schroef dan nog doen?',
          options: ['De schroef blijft drukken terwijl het product krimpt', 'De matrijs gaat een stukje open om lucht eruit te laten', 'De schroef draait terug om het volgende shot te doseren', 'De uitwerppennen duwen het product eruit'],
          answer: 'De schroef blijft drukken terwijl het product krimpt',
          why: 'Kunststof krimpt als hij afkoelt. Zonder extra druk krijg je deukjes en wordt het product te klein. De schroef perst daarom smelt na, tot de smalle ingang van de holte (het aanspuitpunt) is dichtgevroren. Daarna kan er niets meer bij.',
        },
        {
          q: 'In een spuitgietpers smelt een draaiende schroef de kunststof voor het volgende product en meet hij de hoeveelheid af. Wanneer doet hij dat?',
          options: ['Nadat het vorige product uit de matrijs is', 'Terwijl de matrijs opnieuw sluit', 'Tijdens het inspuiten', 'Terwijl het product afkoelt'],
          answer: 'Terwijl het product afkoelt',
          why: 'Het product zit dan toch dicht in de matrijs af te koelen. In die tijd kan de schroef alvast de volgende portie klaarmaken. Zo kost het meestal geen extra tijd. Dit afmeten heet doseren.',
        },
        {
          q: 'De sluitkracht is de kracht waarmee de pers de twee helften van de matrijs dichthoudt. Welke fout krijg je meestal als die te laag is?',
          options: ['Verbrande plekken aan het eind van het product', 'Een vliesje kunststof langs de rand van het product', 'Deukjes in het product boven de dikke delen', 'Korrels die nat worden voor ze smelten'],
          answer: 'Een vliesje kunststof langs de rand van het product',
          why: 'De gesmolten kunststof drukt de matrijs een fractie open en perst zich in de spleet tussen de helften. Dat vliesje heet braam. Verbrande plekken komen van opgesloten lucht, deukjes van een dikke kern die krimpt.',
        },
        {
          q: 'De kunststofkorrels worden niet goed gesmolten en komen als stukjes in het product terecht. Bij welk deel van de machine zoek je de oorzaak?',
          options: ['De sluitunit met de geleidekolommen', 'De spuitunit met de cilinder en de schroef', 'De uitwerppennen in de matrijs', 'De vaste plaat met de matrijshelft'],
          answer: 'De spuitunit met de cilinder en de schroef',
          why: 'De spuitunit smelt de kunststof, met de schroef en de verwarmingsbanden. De sluitunit houdt alleen de matrijs dicht. Eerst was er alleen een zuiger, als in een injectiespuit (patent van de broers Hyatt, 1872). De schroef die smelt én inspuit, kwam pas rond de jaren vijftig.',
        },
        {
          q: 'Een spuitgieterij heeft zes persen. Eén matrijs is op pers 4 goedgekeurd en op de andere niet. Er komen veel meer orders voor dat product. De planner zegt: “Met zes persen lukt dat wel.” Wat antwoord je?',
          options: ['“Klopt, bij drukte kan een andere pers het overnemen.”', '“Klopt, de orders verdelen zich vanzelf over de persen.”', '“Nee, deze orders komen in de rij voor pers 4.”', '“Nee, we moeten er een zevende pers bij kopen.”'],
          answer: '“Nee, deze orders komen in de rij voor pers 4.”',
          why: 'Een matrijs mag alleen draaien op een pers waarop hij is goedgekeurd. De andere vijf kunnen dus stilstaan terwijl pers 4 overloopt: die is het knelpunt. Laat de matrijs daarom op tijd ook op een tweede pers goedkeuren. Dat is veel goedkoper dan een nieuwe pers.',
        },
        {
          q: 'Hoeveel sluitkracht een product vraagt, hangt af van zijn “geprojecteerd oppervlak”: de schaduw als je er vanuit de openingsrichting van de matrijs op schijnt. Een bak van 15 × 20 cm wordt 5 mm hoger, in die richting. Wat gebeurt er met dat oppervlak?',
          hint: 'Houd het product in gedachten voor een lamp die in de openingsrichting schijnt. Wat doet extra hoogte met de schaduw?',
          options: ['Het wordt groter, want de wanden zijn nu ook hoger', 'Het blijft gelijk: de bak is nog steeds 15 × 20 cm', 'Het wordt kleiner, want een hogere wand maakt stijver', 'Het verdubbelt, want de bak heeft twee lange wanden'],
          answer: 'Het blijft gelijk: de bak is nog steeds 15 × 20 cm',
          why: 'Alleen de schaduw telt, omdat de kunststof daar de helften uit elkaar duwt. De hogere wanden worden zijwaarts geduwd, en dat opent de matrijs niet. De bak vraagt dus door zijn hoogte niet meer sluitkracht.',
        },
      ],
      practice: [
        {
          q: 'Je staat bij een spuitgietpers, die gesmolten kunststof in een vorm spuit. Welk onderdeel doet welk werk?',
          kind: 'match',
          pairs: [
            ['Cilinder met schroef', 'Smelt en mengt de kunststof'],
            ['Matrijs', 'Geeft het product zijn vorm'],
            ['Geleidekolommen', 'Laten de bewegende plaat recht schuiven'],
            ['Uitwerppennen', 'Duwen het afgekoelde product eruit'],
          ],
          why: 'Volg de kunststof: in de cilinder smelt ze, in de matrijs krijgt ze haar vorm, en de pennen duwen het product eruit. De geleidekolommen raken de kunststof niet aan. Die zorgen dat de twee helften van de matrijs recht op elkaar sluiten.',
        },
        {
          q: 'Een spuitgietpers maakt een kunststof product in een matrijs. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['De matrijs sluit', 'De schroef spuit de gesmolten kunststof in de holte', 'De pers perst kunststof na tot de ingang van de holte dichtvriest', 'De matrijs gaat open en de pennen werpen het product uit'],
          why: 'In een open matrijs loopt de kunststof weg, dus sluiten gaat voor. Bijpersen kan pas als de holte vol is, en vult de krimp aan. Gaat de matrijs open voordat het product stijf is, dan duwen de pennen het krom.',
        },
      ],
      situation: {
        scene: 'Je bent bij een spuitgieter die toelevert aan een autofabrikant. De planner zegt: “Pers 7 is vrij, daar zetten we de nieuwe matrijs op.”\n\nPers 7 heeft 150 ton sluitkracht. Het nieuwe product is groot en plat.',
        ask: 'Wat vraag je voordat de matrijs erop gaat?',
        model: 'Wat is het geprojecteerd oppervlak van het product en hoeveel sluitkracht heeft de matrijs nodig? Als een groot plat product 200 ton vraagt, krijg je braam op pers 7, en dan verliezen we meer tijd met sorteren dan we winnen met een vrije pers.\n\nEn past de matrijs fysiek tussen de geleidekolommen, en valt de inbouwhoogte, de dikte van de gesloten matrijs, binnen wat de pers kan openen en sluiten?',
        rubric: [
          'Vraagt naar geprojecteerd oppervlak en benodigde sluitkracht',
          'Koppelt te weinig tonnage aan braam en afkeur',
          'Checkt of de matrijs fysiek op de pers past',
        ],
      },
      sayIt: 'Leg een nieuwe accountmanager in 60 seconden uit wat een spuitgietmachine doet en waarom tonnage ertoe doet.',
      terms: [
        { term: 'Sluitkracht', def: 'De kracht, in ton, die de matrijs dichthoudt terwijl de kunststof wordt ingespoten.' },
        { term: 'Geprojecteerd oppervlak', def: 'Het oppervlak van het product gezien vanuit de persrichting: de schaduw.' },
        { term: 'Nadruk', def: 'Druk na het vullen die kunststof naperst terwijl het product krimpt, tot het aanspuitpunt bevriest.' },
        { term: 'Aanspuitpunt', def: 'De kleine opening waardoor de kunststof de holte in stroomt.' },
        { term: 'Deellijn', def: 'De lijn op het product waar de twee matrijshelften op elkaar sluiten; daar ontstaat braam.' },
        { term: 'Geleidekolommen', def: 'De vier dikke kolommen van de sluitunit waarover de bewegende plaat schuift; de matrijs moet ertussen passen. Op de vloer vaak gewoon ‘de kolommen’.' },
      ],
    },
    {
      id: 'eng.moulding.screw',
      gist: 'De schroef smelt vooral door wrijving en doseert één shot; te lange verblijftijd in de cilinder laat warmtegevoelige kunststoffen degraderen.',
      film: 'eng.moulding.screw',
      figure: 'eng.moulding.screw',
      title: 'De schroef: smelten en doseren',
      pre: [
        {
          q: 'Terwijl het product in de matrijs afkoelt, draait de schroef en schuift hij langzaam naar achteren. Wat doet hij?',
          hint: 'De schroef heeft net zijn kunststof afgegeven. Waarom zou hij nu draaien in plaats van alleen terug te schuiven?',
          options: ['De cilinder schoonmaken en daarna spoelen', 'De druk van de matrijs afhalen', 'Het volgende shot smelten en afmeten', 'De kunststof snel afkoelen'],
          answer: 'Het volgende shot smelten en afmeten',
          why: 'Dit is doseren: de draaiende schroef smelt kunststof en verzamelt die vóór zijn punt, en die smelt duwt de schroef terug.',
        },
      ],
      parts: [
        {
          id: 'zones',
          title: 'Drie zones van de schroef',
          teach: [
            'De schroef doet twee dingen. Draaiend smelt en transporteert hij de kunststof; als een zuiger naar voren schuivend spuit hij in. Een gewone schroef is ongeveer 20 keer zo lang als hij dik is.\n\nHij heeft drie zones. In de intrekzone achterin trekken diepe gangen (flights), de spiraalvormige ribben, de koude korrels naar binnen. In de compressiezone wordt het kanaal ondieper, zodat de kunststof wordt samengeperst en gekneed tot hij smelt. De doseerzone voorin maakt de smelt gelijkmatig van temperatuur en menging.',
          ],
          why: [
            'Korrels moeten eerst naar binnen, dan samengeperst en gekneed worden, en pas daarna gelijkmatig zijn. Elke zone doet één stap: een diep kanaal trekt in, een ondieper kanaal perst en kneedt, het laatste stuk maakt egaal.',
          ],
          simpler: [
            'Denk aan een soft-ijsmachine met een draaiende vijzel. Het ijs wordt naar voren geduwd, geperst en gemengd, en komt gelijkmatig uit de tuit. Zo werken de drie zones van de schroef, maar dan met heet kunststof.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'melt',
          title: 'Waar de warmte vandaan komt',
          teach: [
            'De meeste warmte komt niet van de verwarmingsbanden maar van wrijving: de schroef kneedt de kunststof terwijl hij draait. De banden houden vooral de cilinder op temperatuur.\n\nDoseren gaat zo: de schroef draait, smelt verzamelt zich vóór de punt, en die smelt duwt de schroef terug tot hij de ingestelde doseerslag heeft afgelegd, de afstand die precies één shot is. Stuwdruk, de weerstand waartegen de schroef terugschuift, maakt de smelt dichter en beter gemengd.',
          ],
          why: [
            'Kneden kost kracht en die kracht wordt warmte. Doordat de kunststof tussen schroef en cilinderwand wordt geschuurd, ontstaat de meeste warmte in de kunststof zelf.',
          ],
          simpler: [
            'Denk aan het hard wrijven van je handen in de kou. Ze worden warm door de wrijving, zonder dat iemand ze verwarmt. Zo komt de warmte in de kunststof vooral uit het kneden door de schroef.',
          ],
          ask: ['r3'],
        },
        {
          id: 'ring',
          title: 'De terugslagring en het doseren',
          teach: [
            'Op de punt zit de terugslagring, een ventielring die smelt doorlaat bij het doseren en dichtgaat bij het inspuiten, zodat er niets terugstroomt. Een versleten ring geeft een wisselende shotgrootte: het restkussen, de smelt die na het inspuiten vóór de schroef overblijft, springt van shot tot shot.\n\nDoseren gebeurt terwijl het product koelt, dus de doseertijd moet binnen de koeltijd passen. Zo niet, dan bepaalt de schroef de cyclus: de pers is doseer-gelimiteerd (recovery-limited).',
          ],
          why: [
            'Bij het inspuiten duwt de schroef als een zuiger, en zonder klep zou de smelt langs de gangen terugstromen. De ring sluit door de druk en houdt het shot vast; een versleten ring laat het shot wisselen.',
          ],
          simpler: [
            'Denk aan het ventiel van een fietsband. Pomp je, dan gaat het ventiel open voor de lucht. Stop je, dan sluit het en blijft de lucht in de band. De terugslagring laat smelt door, maar niet terug.',
          ],
          ask: ['r2'],
        },
        {
          id: 'dwell',
          title: 'Verblijftijd in de cilinder',
          teach: [
            'De verblijftijd is hoe lang de kunststof heet in de cilinder zit voordat hij wordt ingespoten. Reken grofweg: het aantal shots dat in de cilinder past, keer de cyclustijd.\n\nTe lang, en warmtegevoelige kunststoffen zoals vlamvertraagd PC of PVC degraderen: zwarte puntjes, vergeling, brosse producten. Dat gebeurt bij een klein shot in een grote cilinder, of als de pers op volle temperatuur stilstaat. Een goede insteller zet bij een lange stop de cilindertemperaturen lager en spoelt de oude smelt eruit (purgen) voor de herstart.',
          ],
          why: [
            'Kunststof die lang heet blijft, wordt bij elke minuut iets verder afgebroken. Hoe meer shots er in de cilinder passen, hoe langer elk shot wacht, en een pers die op temperatuur stilstaat laat alles wachten.',
          ],
          simpler: [
            'Denk aan een pot thee die lang blijft staan. Hoe langer het blad in het water zit, hoe bitterder de thee. Warmtegevoelige kunststof wordt ook slechter naarmate de kunststof langer heet in de cilinder zit.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'smallshot',
          title: 'Klein product, grote pers',
          example: {
            kind: 'worked',
            text: 'In de cilinder van een pers past zo’n 600 g smelt van deze kunststof. Product plus aanspuiting weegt 150 g en de cyclus is 30 seconden. De cilinder bevat 600 / 150 = 4 shots, dus een korrel zit zo’n 4 × 30 = 120 seconden, 2 minuten, heet voordat hij wordt ingespoten.\n\nNu komt een klein product van 60 g op dezelfde pers: 600 / 60 = 10 shots, 10 × 30 = 300 seconden, 5 minuten. Staat in het datablad van de leverancier voor dit type bijvoorbeeld maximaal 4 minuten, dan hoort dat kleine product op een kleinere pers.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat instellers zeggen: “Doseren duurt elf seconden en koelen tien. De schroef houdt de cyclus op, niet de matrijs.”',
      recall: [
        {
          q: 'In een cilinder passen vijf shots en de cyclus duurt 24 seconden. Hoe lang zit de kunststof ongeveer in de cilinder voordat hij wordt ingespoten?',
          options: ['Ongeveer 20 minuten', 'Ongeveer 24 seconden lang', 'Ongeveer 5 seconden', 'Ongeveer twee minuten'],
          answer: 'Ongeveer twee minuten',
          why: 'Vijf shots keer 24 seconden is 120 seconden: de kunststof wacht tot al die shots voor hem zijn ingespoten.',
        },
        {
          q: 'In de hete cilinder van een pers draait een schroef. Tussen de schroef en de wand zit een gang waar de kunststof doorheen gaat. Die gang wordt halverwege steeds nauwer. Hoe heet dat deel?',
          options: ['De intrekzone: die haalt de koude korrels naar binnen', 'De compressiezone: die perst de korrels samen tot ze smelten', 'De doseerzone: die maakt de gesmolten massa gelijkmatig', 'De spuitmond: die geeft de smelt door aan de matrijs'],
          answer: 'De compressiezone: die perst de korrels samen tot ze smelten',
          why: 'In een nauwe gang wrijven de korrels tegen elkaar en tegen de wand, en die wrijving geeft de meeste warmte. Ervoor zit de intrekzone, waar de korrels nog hard zijn. Erna komt de doseerzone, waar bijna alles al gesmolten is.',
        },
        {
          q: 'Na elk shot smelt de schroef nieuwe kunststof voor het volgende. Dat duurt 14 seconden. Tegelijk koelt het product in de matrijs, en dat duurt 10 seconden. Wat bepaalt hoe lang de cyclus duurt?',
          options: ['De koeltijd van het product in de gesloten matrijs', 'Het openen en sluiten van de matrijs', 'Het doseren: de pers moet erop wachten', 'De snelheid waarmee wordt ingespoten'],
          answer: 'Het doseren: de pers moet erop wachten',
          why: 'De pers kan pas weer inspuiten als de schroef genoeg kunststof klaar heeft, dus de 4 seconden extra komen bij de cyclus. Zo’n pers heet doseer-gelimiteerd.',
        },
        {
          lintOk: 'Dryers heat the granules, so dryer air is a real mix-up about where the melting heat comes from.', q: 'In een spuitgietpers worden kunststof korrels gesmolten in een cilinder met een draaiende schroef. Waar komt de meeste warmte vandaan?',
          options: ['Wrijving door de draaiende schroef', 'De verwarmingsbanden om de cilinder', 'De hete matrijs bij het mondstuk', 'De warme lucht uit de materiaaldroger'],
          answer: 'Wrijving door de draaiende schroef',
          why: 'De schroef wrijft en kneedt de korrels tegen de wand, en daar worden ze heet van. De verwarmingsbanden houden de cilinder vooral op temperatuur. Zet je dus alleen de banden lager, dan kan de kunststof toch te heet worden.',
        },
        {
          q: 'Een kunststof mag hooguit 5 minuten in de hete cilinder van de pers zitten, anders gaat hij achteruit. Een collega rekent uit dat het er 3 zijn, zolang de pers draait. Hij is tevreden. Wat vraag je hem?',
          options: ['“Hoelang staat de pers overdag weleens stil?”', '“Kan het voor de zekerheid ook in 2 minuten?”', '“Kan er een grotere cilinder op deze pers?”', '“Is die 5 minuten wel echt een harde grens?”'],
          answer: '“Hoelang staat de pers overdag weleens stil?”',
          why: 'Bij een stop van een uur zit de kunststof een uur in de hitte, wat de berekening ook zegt. De 3 minuten gelden bij een draaiende pers. In een grotere cilinder blijft de kunststof juist langer zitten. Spreek dus af wat er bij een stop gebeurt, zoals de cilinder leegspuiten of koeler zetten.',
        },
      ],
      practice: [
        {
          q: 'De schroef in een spuitgietpers voert kunststof aan, smelt die en spuit hem in de matrijs. Welk deel van de schroef doet wat?',
          kind: 'match',
          pairs: [
            ['Intrekzone', 'Trekt de koude korrels naar binnen'],
            ['Compressiezone', 'Perst en kneedt de kunststof tot hij smelt'],
            ['Doseerzone', 'Maakt de smelt gelijkmatig'],
            ['Terugslagring', 'Sluit bij het inspuiten zodat niets terugstroomt'],
          ],
          why: 'De korrels gaan van achter naar voren: eerst worden ze naar binnen getrokken, dan geperst en gesmolten, dan goed gemengd. De ring zit voorop. Is die versleten, dan lekt er bij het inspuiten kunststof terug en wordt niet elk product even vol.',
        },
        {
          q: 'Kunststof mag niet te lang heet blijven, anders gaat ze kapot. In welke gevallen blijft ze langer in de hete cilinder van de pers? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De cilinder is groot en elk product gebruikt maar een beetje', 'De pers maakt per minuut meer producten dan eerst', 'De pers staat stil, maar de verwarming blijft aan', 'Elk product gebruikt meer kunststof uit dezelfde cilinder', 'De matrijs gaat na elk product sneller open en dicht'],
          answers: ['De cilinder is groot en elk product gebruikt maar een beetje', 'De pers staat stil, maar de verwarming blijft aan'],
          why: 'Gaat er per keer weinig uit een grote voorraad, dan moet elke korrel lang op zijn beurt wachten. Staat de pers stil, dan gaat er niets uit. Hoe meer kunststof er per minuut doorheen gaat, hoe korter dit wachten, de verblijftijd, duurt.',
        },
      ],
      situation: {
        scene: 'Je loopt een gemba walk bij een spuitgieter. Een klein connectorhuisje draait op een grote pers van 300 ton, “want die was vrij”.\n\nDe operator vertelt over zwarte puntjes in sommige producten, vooral na de lunchpauze.',
        ask: 'Wat vraag je?',
        model: 'Hoeveel van de cilinder gebruikt één shot, en hoe lang zit de kunststof heet voordat hij wordt ingespoten? Een klein shot in een grote cilinder betekent een lange verblijftijd, en een lunchpauze op volle temperatuur maakt dat erger. Zwarte puntjes passen in dat beeld.\n\nIs er een kleinere pers waarop deze matrijs is vrijgegeven? En wat doet de insteller bij een stop: temperaturen omlaag en spoelen voor de herstart?',
        rubric: [
          'Koppelt de zwarte puntjes aan de verblijftijd in een te grote cilinder',
          'Vraagt wat er bij stops met de smelt gebeurt',
          'Stelt een beter passende pers of een stopprocedure voor',
        ],
      },
      sayIt: 'Leg een productieplanner in 60 seconden vanuit de schroef uit waarom een matrijs niet zomaar op elke vrije pers kan.',
      terms: [
        { term: 'Intrekzone', def: 'Het achterste deel van de schroef, met diepe gangen, dat de koude korrels naar binnen trekt.' },
        { term: 'Compressiezone', def: 'Het middelste deel van de schroef, waar het kanaal ondieper wordt en de kunststof samenperst tot hij smelt.' },
        { term: 'Doseerzone', def: 'Het voorste deel van de schroef, dat de smelt gelijkmatig maakt in temperatuur en menging.' },
        { term: 'Doseerslag', def: 'De afstand die de schroef bij het doseren terugschuift; die bepaalt hoeveel kunststof één shot bevat.' },
        { term: 'Verblijftijd', def: 'Hoe lang de kunststof heet in de cilinder zit voordat hij wordt ingespoten; ongeveer shots in de cilinder × cyclustijd.' },
      ],
    },
    {
      id: 'eng.moulding.clamp',
      gist: 'Een pers moet vier checks halen: sluitkracht, shotvolume, inbouw en openingsslag; een grotere pers is niet veiliger.',
      figure: 'eng.moulding.screw',
      title: 'De juiste pers kiezen',
      pre: [
        {
          q: 'Een matrijs heeft 220 ton nodig. Twee persen zijn vrij: 250 ton met een cilinder voor 85 cm³, en 300 ton met een cilinder voor 170 cm³. Het shot is 72 cm³. Welke pers past beter?',
          options: ['De 250 ton: die zit het dichtst bij de tonnage', 'De 300 ton: het shot past goed in de cilinder', 'Allebei: de tonnage is genoeg om te kiezen', 'Geen van beide: er is 400 ton nodig'],
          answer: 'De 300 ton: het shot past goed in de cilinder',
          why: 'Op de 250-tonner neemt het shot zo’n 85% van de cilinder, te veel; op de 300-tonner zo’n 42%, precies goed.',
        },
      ],
      parts: [
        {
          id: 'force',
          title: 'De sluitkracht van de matrijs',
          teach: [
            'Voordat een matrijs op een pers gaat, checkt de procesengineer vier dingen: sluitkracht, shotvolume, inbouw en openingsslag.\n\nSluitkracht is het geprojecteerd oppervlak van alle holtes plus de aanspuiting, keer de gemiddelde holtedruk: de druk van de smelt in de holte. Die ligt meestal rond 300 tot 600 bar, oftewel 0,3 tot 0,6 ton per cm². Makkelijk vloeiend PP zit laag; dunne wanden, lange vloeiwegen en glasgevuld PA zitten hoog, rond 0,65 ton per cm² of meer.',
          ],
          why: [
            'De smelt drukt in elke holte met een gemiddelde druk, en die werkt op het hele geprojecteerde oppervlak. Meer oppervlak of een hogere druk betekent meer kracht die de matrijs open wil duwen, en de pers houdt daar tegenin.',
          ],
          simpler: [
            'Denk aan een autoband. Het stukje dat de weg raakt, draagt de auto: hoe groter dat stukje en hoe hoger de bandenspanning, hoe meer kracht de band kan opvangen. De kracht in een matrijs is ook druk maal oppervlak.',
          ],
          pictures: [
            { id: 'eng.moulding.clamp.checks', alt: 'Tabel met de vier checks voordat een matrijs op een pers gaat, elk met zijn vuistregel.' },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'volume',
          title: 'Het shot en de cilinder',
          teach: [
            'Het shotvolume is het volume kunststof per shot: alle producten plus de aanspuiting. Deel dat door het maximale shotvolume van de cilinder, dat volgt uit schroefdiameter en slag, en je hebt de cilinderbenutting.\n\nVuistregel: 20 tot 80%, liefst 40 tot 60%. Onder de 20% zit de kunststof te lang in de cilinder en degradeert hij. Boven de 80% krijgt de schroef hem niet op tijd gelijkmatig gesmolten: ongesmolten korrels, en een cyclus die op doseren wacht. Sommige engineers houden 65% als plafond.',
          ],
          why: [
            'De kunststof heeft tijd nodig om te smelten. Een shot dat de cilinder bijna leegt, geeft de kunststof te weinig tijd en smelt niet gelijkmatig; een shot dat maar een klein deel leegt, laat de rest te lang heet wachten.',
          ],
          simpler: [
            'Denk aan een wasmachine. Zit de trommel propvol, dan kunnen de kleren niet bewegen en worden ze niet schoon. Draait de machine met maar een sok erin, dan verspil je water en stroom. Zo moet een shot de cilinder redelijk vullen.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'fit',
          title: 'Past de matrijs fysiek?',
          model: { id: 'eng.moulding.clamp.fit', after: 0 },
          teach: [
            'Daarna moet de matrijs fysiek passen. Hij moet tussen de geleidekolommen door, de vier kolommen van de sluitunit. Zijn inbouwhoogte, de dikte van de gesloten matrijs, moet tussen het minimum en maximum van de pers liggen.\n\nDe openingsslag, hoe ver de bewegende plaat kan openen, moet het product laten vallen of een robot erbij laten: een gangbare vuistregel is twee keer de diepte van het product plus ruimte voor de grijper. Diepe emmers vragen een lange slag, niet alleen meer ton.',
          ],
          why: [
            'Een matrijs is een vast stalen blok dat tussen de kolommen moet en tussen de platen moet sluiten. De pers kan niet dikker of dunner worden, en de plaat moet ver genoeg opengaan om het product vrij te laten.',
          ],
          simpler: [
            'Denk aan een kast die je in een nis wilt zetten. De kast moet tussen de wanden passen, niet te hoog zijn en de deur moet nog open kunnen. Zo moet een matrijs tussen de kolommen en binnen de slag van de pers passen.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'bigger',
          title: 'Groter is niet veiliger',
          teach: [
            'Groter is niet veiliger. Een te grote pers kost een hoger uurtarief en meer energie, en zijn grote schroef doseert kleine shots slecht. Te veel sluitkracht drukt bovendien de ontluchting dicht en laat de deellijn slijten.\n\nDaarom zetten spuitgieters de sluitkracht op wat de matrijs nodig heeft plus zo’n 10 tot 20% marge, niet op het maximum van de pers. Een goede vraag bij de lijst van welke matrijs op welke pers mag: “Welke persen halen alle vier de checks, niet alleen de tonnage?”',
          ],
          why: [
            'Een grote pers draait een grote schroef en een grote sluiting, ook voor een klein product. Dat kost meer energie per uur, een grote schroef doseert een klein shot slecht, en te veel kracht drukt de ontluchting dicht.',
          ],
          simpler: [
            'Denk aan een vrachtwagen die een klein pakketje bezorgt. Dat kost veel brandstof en staat in de weg, terwijl een bestelbus genoeg was. Een te grote pers kost zo ook meer per uur en doseert een klein shot slecht.',
          ],
          ask: ['r3'],
        },
        {
          id: 'lid',
          title: 'Een PP-deksel op twee persen',
          example: {
            kind: 'faded',
            text: 'Een PP-deksel draait in een 2-voudige matrijs. Het geprojecteerd oppervlak is 180 cm² per product plus 20 cm² aanspuiting: 380 cm² totaal. Met dunne wanden rekent de engineer met een gemiddelde holtedruk van 450 bar, zo’n 0,45 ton per cm². Elk product is 45 cm³ en de aanspuiting 10 cm³: een shot van 100 cm³.\n\nDe sluitkracht komt met 15% marge op zo’n 197 ton. Twee persen zijn vrij, en de matrijs past op allebei qua inbouwhoogte en kolommen. Pers A: 200 ton, maximaal shotvolume 120 cm³, dus het shot is 83% van de cilinder. Pers B: 250 ton, maximaal shotvolume 250 cm³, dus 40%.',
            ask: 'Welke pers kies je, en waarom is de tonnage alleen niet genoeg?',
            reveal: 'Pers B. De tonnage is op beide persen genoeg, maar op pers A zit het shot boven de 80%: ongesmolten korrels en een cyclus die op doseren wacht. Op pers B is het 40%, precies goed. Wie alleen naar de tonnage kijkt, kiest de verkeerde.',
          },
          pictures: [
            { id: 'eng.moulding.clamp.presses', alt: 'Tabel van pers A tegenover pers B: sluitkracht, maximaal shotvolume en cilinderbenutting.' },
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Tonnage is prima op de 200, maar het shot is drieëntachtig procent van de cilinder. Zet hem op de 250.”',
      recall: [
        {
          q: 'Een matrijs gaat van makkelijk vloeiend PP naar glasgevuld PA, in precies dezelfde vorm. Wat gebeurt er met de benodigde sluitkracht?',
          options: ['Die blijft gelijk: het oppervlak is hetzelfde', 'Die daalt, want glasvezel maakt de kunststof stijver', 'Die stijgt, want de smelt vraagt een hogere druk in de holte', 'Die verdwijnt zodra het product afkoelt'],
          answer: 'Die stijgt, want de smelt vraagt een hogere druk in de holte',
          why: 'Stroperige, glasgevulde smelt vraagt meer druk om de holte te vullen, en die druk werkt op hetzelfde oppervlak. Dus de sluitkracht stijgt.',
        },
        {
          q: 'Een pers kan per keer hooguit 100 gram kunststof inspuiten. Jouw product gebruikt 30 gram. De vuistregel: 20 tot 80% van het maximum mag, 40 tot 60% is het beste. Wat zeg je over deze pers?',
          options: ['Hij kan, maar een iets kleinere pers past beter', 'Hij is te klein, want 30 gram vraagt een grotere pers', 'Hij past het best, want hij heeft veel ruimte over', 'Hij kan niet, want 30 gram ligt onder het minimum'],
          answer: 'Hij kan, maar een iets kleinere pers past beter',
          why: '30 van de 100 gram is 30%: toegestaan, maar niet ideaal. Er blijft veel kunststof in de hete cilinder wachten, en die kan daardoor verouderen. In een kleinere cilinder is elke korrel sneller aan de beurt.',
        },
        {
          q: 'In de hete cilinder van een spuitgietpers zit genoeg gesmolten kunststof voor tien producten. Per keer gaat er dus maar 10% uit. Wat is het grootste risico?',
          options: ['Braam op de deellijn van het product', 'De pers haalt de sluitkracht van de matrijs niet', 'De matrijs past niet tussen de kolommen', 'De kunststof gaat kapot doordat die te lang heet blijft'],
          answer: 'De kunststof gaat kapot doordat die te lang heet blijft',
          why: 'Elke korrel moet tien producten lang wachten op zijn beurt, en al die tijd is hij heet. Kunststof die te lang heet is, wordt zwakker en kan verkleuren. Kies dan een pers met een kleinere cilinder.',
        },
        {
          q: 'Een pers moet de matrijs met 150 ton dichthouden. Er staat een pers van 400 ton vrij, en de matrijs past erop. Een collega noemt dat de veilige keus. Waarom klopt dat niet?',
          options: ['Een pers van 400 ton kan niet onder de 300 ton draaien', 'De pers kost meer per uur en doseert kleine shots slecht', 'De matrijs laat dan kunststof lekken langs de rand', 'Een grote pers houdt een kleine matrijs niet stevig vast'],
          answer: 'De pers kost meer per uur en doseert kleine shots slecht',
          why: 'Je betaalt elk uur voor kracht die je niet gebruikt. Een grote pers heeft vaak ook een grote cilinder, en die meet kleine porties minder goed af. Zet je de kracht te hoog, dan slijten de randen van de matrijs en kan de lucht er niet meer uit.',
        },
        {
          q: 'Een diepe emmer gaat op pers 9 draaien. De sluitkracht van die pers is genoeg, maar de robot kan de emmer niet uit de open matrijs halen. Welke controle is vooraf overgeslagen?',
          options: ['De sluitkracht', 'Het shotvolume', 'De openingsslag', 'De inbouwhoogte'],
          answer: 'De openingsslag',
          why: 'De openingsslag is hoe ver de plaat opengaat. Voor een diepe emmer en een robot is een lange slag nodig, ook als de tonnage klopt.',
        },
        {
          q: 'Een gesloten matrijs is 450 mm dik. In pers X passen matrijzen van 250 tot 400 mm. De kracht en de cilinder van die pers zijn wel goed. Wat doe je?',
          options: ['Pers X gebruiken, want de kracht is genoeg', 'Een pers kiezen waar 450 mm in past', 'De sluitkracht verhogen tot de matrijs past', 'Minder kunststof inspuiten zodat het past'],
          answer: 'Een pers kiezen waar 450 mm in past',
          why: 'Een matrijs die dikker is dan de pers aankan, krijg je er niet in, hoe sterk de pers ook is. Kijk daarom altijd naar drie dingen: de kracht, de cilinder en de maat.',
        },
      ],
      practice: [
        {
          q: 'Hoeveel sluitkracht je per cm² productoppervlak nodig hebt, verschilt. Wanneer heb je er meer nodig? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Dunne wanden', 'Makkelijk vloeiend PP', 'Lange vloeiwegen', 'Een klein shot in een grote cilinder', 'Glasgevuld nylon (PA)'],
          answers: ['Dunne wanden', 'Lange vloeiwegen', 'Glasgevuld nylon (PA)'],
          why: 'Dunne wanden en lange vloeiwegen vragen meer druk om te vullen, en glasgevuld PA stroomt stroperig. Makkelijk PP zit juist laag.',
        },
        {
          q: 'Een spuitgietpers houdt een vorm (de matrijs) dicht en spuit er kunststof in. Je controleert of een matrijs op een pers past. Wat reken of meet je bij elke controle?',
          kind: 'match',
          pairs: [
            ['Kan de pers de matrijs dichthouden?', 'Oppervlak van het product keer de druk, plus wat marge'],
            ['Past de hoeveelheid kunststof bij de pers?', 'De vulling van de cilinder: liefst 40 tot 60% van het maximum'],
            ['Past de dichte matrijs erin?', 'De dikte van de matrijs, tussen de kleinste en grootste maat van de pers'],
            ['Gaat de matrijs ver genoeg open?', 'Of het product eruit kan vallen, of een robot erbij kan'],
          ],
          why: 'De kunststof drukt de matrijs open, dus de pers moet harder terugdrukken. Een bijna lege cilinder houdt de kunststof te lang heet, een volle geeft geen ruimte. En een matrijs die te dun of te dik is, krijgt de pers niet goed dicht.',
        },
      ],
      situation: {
        scene: 'Je zit in een capaciteitsoverleg bij een spuitgieter. Pers 12, 350 ton, is voor 95% bezet; pers 9, 220 ton, voor 60%.\n\nDe productiemanager vraagt waarom de grote matrijs 5120 niet gewoon naar pers 9 kan: “Hij heeft maar zo’n 190 ton nodig.”',
        ask: 'Wat check je voordat je ja zegt?',
        model: 'Tonnage is één van de vier checks. Past matrijs 5120 tussen de kolommen van pers 9, valt de inbouwhoogte binnen het bereik van de pers, en is de openingsslag genoeg om het product eruit te krijgen?\n\nEn welk deel van de cilinder van pers 9 gebruikt het shot? Boven zo’n 80% ruilen we een capaciteitsprobleem in voor ongesmolten korrels en een langere cyclus. Halen we alle vier, dan draaien we een proef en geven we de matrijs vrij op pers 9.',
        rubric: [
          'Checkt de inbouw: kolommen, inbouwhoogte, openingsslag',
          'Checkt de cilinderbenutting, niet alleen de tonnage',
          'Stelt een proef voor en het bijwerken van de vrijgave per pers',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden de vier checks uit voordat een matrijs op een andere pers mag.',
      terms: [
        { term: 'Holtedruk', def: 'De druk van de smelt in de holte; het gemiddelde, vaak 300 tot 600 bar, bepaalt de benodigde sluitkracht.' },
        { term: 'Shotvolume', def: 'Het volume kunststof in één shot: alle producten plus de aanspuiting.' },
        { term: 'Cilinderbenutting', def: 'Het shotvolume als deel van het maximale shotvolume van de cilinder; mik op 20 tot 80%, liefst 40 tot 60%.' },
        { term: 'Inbouwhoogte', def: 'De dikte van de gesloten matrijs; die moet tussen het minimum en maximum van de pers liggen.' },
        { term: 'Openingsslag', def: 'Hoe ver de bewegende plaat kan openen; genoeg om het product eruit of een robot erin te laten.' },
      ],
    },
    {
      id: 'eng.moulding.electric',
      gist: 'Elektrische persen verbruiken minder kWh per kg dan hydraulische, maar studies verschillen; meet het op je eigen producten en weeg ook de prijs mee.',
      figure: 'eng.moulding.screw',
      title: 'Hydraulisch, elektrisch en speciale persen',
      pre: [
        {
          q: 'Een spuitgieter vervangt een oude hydraulische pers door een volelektrische pers van dezelfde maat. Welk voordeel is het zekerst?',
          options: ['Minder energie per kilo kunststof', 'Meer sluitkracht voor dezelfde pers', 'Goedkopere matrijzen voor de pers', 'Een kortere koeltijd in de matrijs'],
          answer: 'Minder energie per kilo kunststof',
          why: 'Elektrische aandrijvingen gebruiken alleen stroom als een as beweegt; sluitkracht, matrijsprijs en koeltijd hangen af van matrijs en kunststof.',
        },
      ],
      parts: [
        {
          id: 'drives',
          title: 'Hydraulisch, elektrisch of hybride',
          teach: [
            'Een hydraulische pers drijft elke beweging aan met olie: een pomp, kleppen en cilinders. Hij is robuust, levert goedkoop grote krachten, en stuurt makkelijk cilinders in de matrijs aan, bijvoorbeeld om kernen te trekken (core pulls).\n\nEen volelektrische pers heeft per as een servomotor, een nauwkeurig geregelde elektromotor. Hij gebruikt alleen stroom als hij beweegt, herhaalt preciezer, is stiller en lekt geen olie; daarom kiezen medische spuitgieters hem graag. Een hybride machine combineert beide, meestal een elektrische schroef met een hydraulische sluiting.',
          ],
          why: [
            'Een hydraulische pers laat een pomp olie door leidingen en cilinders persen, en dat kan lekken en warm worden. Een servomotor per as gebruikt alleen stroom tijdens de beweging en stuurt die nauwkeurig, zonder olie.',
          ],
          simpler: [
            'Denk aan een lamp met een bewegingsmelder. Een gewone lamp brandt de hele dag, deze alleen als er iemand loopt. Een volelektrische pers gebruikt zo ook alleen stroom als een as beweegt, en een hydraulische houdt de pomp aan.',
          ],
          pictures: [
            { id: 'eng.moulding.electric.types', alt: 'Tabel van de hydraulische, volelektrische en hybride pers en hoe elk zijn bewegingen aandrijft.' },
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'energy',
          title: 'Energie per kilo kunststof',
          teach: [
            'Energie vergelijk je als specifiek energieverbruik: kWh per kg verwerkte kunststof. De gepubliceerde cijfers verschillen, maar het gat is groot. Een Amerikaanse studie mat zo’n 0,6 kWh/kg op een hydraulische en 0,16 op een volelektrische pers; een MIT-analyse inclusief koelers en drogers vond voor elektrisch ongeveer een derde minder.\n\nModerne hydraulische persen met servogestuurde pompen dichten een deel van dat gat. Vraag dus naar de gemeten kWh per kg op je eigen producten, niet naar het folder-cijfer.',
          ],
          why: [
            'Een gewone hydraulische pomp draait door en perst olie rond, ook als er weinig beweegt, en dat verlies wordt warmte. Een servomotor gebruikt alleen stroom tijdens de beweging, dus het verschil zit vooral in de pauzes van de cyclus.',
          ],
          simpler: [
            'Denk aan een inductiekookplaat. Die verwarmt alleen de pan, terwijl een gasbrander ook de lucht eromheen warm maakt. Vergelijk je beide per liter gekookt water, dan zie je het verschil. Zo vergelijk je persen per kilo kunststof.',
          ],
          ask: ['r0'],
        },
        {
          id: 'multi',
          title: '2K en omspuiten',
          model: { id: 'eng.moulding.electric.multi', after: 0 },
          teach: [
            'Tweecomponenten-spuitgieten, op de vloer 2K, gebruikt twee spuitunits op één pers om twee kunststoffen tot één product te spuiten: een harde PP-greep met een zachte laag TPE, een rubberachtige kunststof, bijvoorbeeld. Vaak draait de matrijs tussen de twee shots op een draaitafel. Eén pers vervangt twee matrijzen en een montagestap.\n\nBij omspuiten gaat er een metalen deel in de matrijs, zoals een draadbus of een contactpen (insert), en wordt de kunststof eromheen gespoten, vaak op een verticale pers waar de inserts blijven liggen.',
          ],
          why: [
            'De tweede kunststof wordt tegen de eerste gespoten, zolang die nog warm is, en hecht eraan. Een draaitafel of schuif brengt het eerste deel naar de tweede holte; bij omspuiten ligt het metalen deel al in de matrijs.',
          ],
          simpler: [
            'Denk aan een ijslolly. Het stokje ligt eerst in het vormpje en het sap wordt eromheen bevroren, zodat het stokje vastzit. Bij omspuiten ligt een metalen deel in de matrijs en wordt de kunststof eromheen gespoten.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'invest',
          title: 'Meer dan energie alleen',
          teach: [
            'Bij een investering weegt een manufacturing engineer meer dan energie. Elektrische persen zijn duurder in aanschaf, en bij heel grote persen zijn hydraulisch en hybride nog gangbaar. 2K en omspuiten schrappen montage, maar vragen complexere matrijzen, automatisering en een langere vrijgave.\n\nVragen die geloofwaardig klinken: “Wat is ons gemeten kWh per kg vandaag?”, “Wat levert betere herhaalbaarheid ons op aan afkeur?” en “Welke van onze matrijzen hebben hydraulische kerntrekkers nodig?”',
          ],
          why: [
            'Elke keuze verschuift kosten van de ene post naar de andere. De elektrische pers bespaart elk draaiuur energie maar kost meer in aanschaf; 2K bespaart een montagestap maar vraagt een duurdere matrijs en meer vrijgavewerk.',
          ],
          simpler: [
            'Denk aan zonnepanelen op een dak. Ze kosten bij de aanschaf veel en besparen daarna op stroom. Of het zich terugverdient, hangt af van meer dan de prijs van stroom, zoals hoeveel zon er echt komt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'payback',
          title: 'Pers van 30 kilo per uur',
          example: {
            kind: 'faded',
            text: 'Een pers maakt 30 kg producten per uur en draait 6.000 uur per jaar: 180.000 kg. Neem aan dat de oude hydraulische pers 0,6 kWh per kg verbruikt en een nieuwe volelektrische 0,3 kWh per kg, een voorzichtige besparing naast de gepubliceerde studies. Neem stroom aan op € 0,20 per kWh en € 40.000 meerprijs voor de elektrische pers.\n\nDat geeft een terugverdientijd van zo’n 3,7 jaar op energie alleen.',
            ask: 'Is die terugverdientijd genoeg reden om de elektrische pers te kopen, en welke vragen stel je nog meer?',
            reveal: 'Besparing: 0,3 kWh per kg × 180.000 kg = 54.000 kWh, × € 0,20 = € 10.800 per jaar. Terugverdientijd: 40.000 / 10.800 ≈ 3,7 jaar. Netjes, maar niet doorslaggevend: precisie, afkeur en schoon werken geven vaak de doorslag. Vraag ook of die 0,3 kWh per kg op onze eigen producten is gemeten, en welke matrijzen hydraulische kerntrekkers nodig hebben.',
          },
          pictures: [
            { id: 'eng.moulding.electric.payback', alt: 'Het energievoorbeeld in drie stappen: bespaarde kWh, euro per jaar en de terugverdientijd in jaren.' },
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “De elektrische verdient zich op energie in minder dan vier jaar terug, en het shotgewicht staat als een huis.”',
      recall: [
        {
          q: 'Een spuitgieter wil twee persen eerlijk vergelijken op energie. Op de ene maakt hij kleine doppen, op de andere zware bakken. De productgewichten en cyclustijden verschillen dus sterk. Welke maat gebruikt hij?',
          options: ['De gemeten kWh per uur dat de pers draait', 'De gemeten kWh per product dat de pers maakt', 'De gemeten kWh per kilo kunststof die hij verwerkt', 'De gemeten kW op het zwaarste moment van een cyclus'],
          answer: 'De gemeten kWh per kilo kunststof die hij verwerkt',
          why: 'Een pers die per uur of per product meer stroom gebruikt, kan gewoon meer kunststof verwerken. Deel je door de kilo’s, dan valt dat verschil weg. Kijken per product mag als beide persen hetzelfde product maken. Meet zelf: de folder kent jouw producten niet.',
        },
        {
          q: 'Een spuitgieter wil een duurdere, volelektrische pers aan zijn directie voorstellen. De pers zal weinig uren draaien. Nu gaat veel weg doordat elk shot net iets anders weegt. Welke vraag levert het sterkste argument op?',
          options: ['Wat besparen we per jaar aan stroom?', 'Wat besparen we per jaar aan onderhoud?', 'Wat besparen we per jaar aan afkeur?', 'Wat besparen we per jaar aan omstellen?'],
          answer: 'Wat besparen we per jaar aan afkeur?',
          why: 'Een elektrische pers herhaalt zijn bewegingen preciezer, dus het gewicht schommelt minder en er wordt minder afgekeurd. Hier zit het grote verlies, en je kunt het zelf meten. Stroom is het sterkste argument bij een pers die veel uren draait.',
        },
        {
          lintOk: 'A crate with a lid is the near miss of two-component moulding: two parts, but one material and no joint in the mould.', q: 'Een fabriek wil twee materialen in één matrijs combineren. Welk product is typisch werk voor tweecomponenten-spuitgieten?',
          options: ['Een eenkleurig PP-krat met een deksel erop', 'Een glasgevulde nylon motorbeugel', 'Een kunststof deel rond een metalen pen', 'Een tandenborstel met een zachte grip'],
          answer: 'Een tandenborstel met een zachte grip',
          why: '2K spuit twee kunststoffen tot één product op één pers, hier hard en zacht. Kunststof om een metalen pen is omspuiten, en glasvezel zit al in de korrel.',
        },
        {
          q: 'Een fabriek spuit medische producten in een schone ruimte. Ze kiest daar een volelektrische pers en geen hydraulische. Wat is daarvoor de beste reden?',
          options: ['De pers is goedkoper om te kopen en te plaatsen', 'De motoren werken zonder olie en bewegen steeds gelijk', 'De pers houdt de matrijs met meer kracht dicht', 'De pers gebruikt minder stroom en maakt minder lawaai'],
          answer: 'De motoren werken zonder olie en bewegen steeds gelijk',
          why: 'Een hydraulische pers beweegt met olie onder druk, en die kan lekken. Dat wil je niet in een schone ruimte. Een elektrische pers stopt ook elke keer op dezelfde plek. Minder stroom en lawaai klopt ook, maar dat is in iedere fabriek prettig. In aanschaf is hij juist duurder.',
        },
        {
          q: 'De terugverdientijd op energie van een elektrische pers is 3,7 jaar bij 6.000 draaiuren per jaar. Wat gebeurt er als de pers maar 3.000 uur per jaar draait?',
          options: ['Hij wordt ongeveer twee keer zo lang', 'Hij blijft gelijk, want de meerprijs verandert niet', 'Hij wordt korter, want de pers verbruikt minder', 'Hij wordt ongeveer de helft zo lang'],
          answer: 'Hij wordt ongeveer twee keer zo lang',
          why: 'Met halve draaiuren is de besparing per jaar ook de helft, terwijl de meerprijs gelijk blijft. De terugverdientijd wordt dus ongeveer twee keer zo lang.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek vergelijkt vier soorten spuitgietpersen. Wat hoort bij welke pers?',
          kind: 'match',
          pairs: [
            ['Hydraulische pers', 'Olie, pompen en kleppen: goedkoop veel kracht'],
            ['Volelektrische pers', 'Een servomotor per as, stroom alleen bij beweging'],
            ['Hybride pers', 'Elektrische schroef met een hydraulische sluiting'],
            ['2K-pers', 'Twee spuitunits voor twee kunststoffen in één product'],
          ],
          why: 'De eerste drie verschillen in wat ze laat bewegen: olie, elektromotoren of allebei. Olie geeft goedkoop veel kracht, maar de pomp vraagt ook stroom als er niets beweegt. De 2K-pers gaat over iets anders: twee kunststoffen in één product.',
        },
        {
          q: 'Bij omspuiten krijgt een metalen deel een jas van kunststof, zoals het handvat van een schroevendraaier. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Het metalen deel in de open matrijs leggen', 'De matrijs sluiten', 'De kunststof rond het metalen deel spuiten', 'Het afgekoelde product uitnemen'],
          why: 'Het metaal kan er alleen in als de matrijs openstaat. Spuiten kan pas als hij dicht is, anders loopt de kunststof weg. En uitnemen kan pas als de kunststof om het metaal hard is.',
        },
      ],
      situation: {
        scene: 'Je zit in een investeringsoverleg bij een spuitgieter. De plantmanager wil drie oude hydraulische persen van 150 ton vervangen door volelektrische.\n\nDe business case laat alleen de energiebesparing uit de folder van de leverancier zien.',
        ask: 'Wat vraag je om de case stevig te maken?',
        model: 'Wat is ons gemeten kWh per kg op deze drie persen vandaag, met de matrijzen die er echt op draaien? Folderbesparingen gaan uit van een ander product en een andere cyclus.\n\nEn wat verandert er nog: daalt onze afkeur door betere herhaalbaarheid, hebben matrijzen hydraulische kerntrekkers nodig, en wat is de meerprijs? Dan laten we een terugverdientijd zien op energie én afkeur samen, niet op een foldercijfer.',
        rubric: [
          'Vraagt naar gemeten kWh per kg, niet naar foldercijfers',
          'Neemt afkeur en precisie mee naast energie',
          'Checkt matrijsbehoeften zoals hydraulische kerntrekkers voor het besluit',
        ],
      },
      sayIt: 'Leg een financieel directeur in 60 seconden uit wanneer een volelektrische pers zijn hogere prijs waard is.',
      terms: [
        { term: 'Volelektrische pers', def: 'Een spuitgietpers die elke as aandrijft met elektrische servomotoren in plaats van hydrauliek.' },
        { term: 'Servomotor', def: 'Een elektromotor met nauwkeurige regeling van positie en snelheid.' },
        { term: 'Hybride machine', def: 'Een pers die elektrische en hydraulische aandrijving combineert, bijvoorbeeld een elektrische schroef en een hydraulische sluiting.' },
        { term: 'Specifiek energieverbruik', def: 'Energie per kilo verwerkte kunststof, in kWh/kg; de eerlijke manier om persen te vergelijken.' },
        { term: 'Tweecomponenten-spuitgieten', def: 'Twee kunststoffen tot één product spuiten op één pers met twee spuitunits (2K).' },
        { term: 'Omspuiten', def: 'Kunststof spuiten rond een metalen deel dat in de matrijs is gelegd, zoals een draadbus of een contact.' },
      ],
    },
    {
      id: 'eng.moulding.cycle',
      gist: 'Koelen is vaak 50 tot 80% van de cyclustijd en groeit met het kwadraat van de wanddikte; holtes en cyclustijd bepalen de output per uur.',
      film: 'eng.moulding.cycle',
      figure: 'eng.moulding.cycle',
      title: 'Cyclustijd en output',
      pre: [
        {
          q: 'Een product heeft een spuitgietcyclus van 30 seconden. Hoeveel van die seconden stroomt de kunststof ongeveer de matrijs in?',
          options: ['Zo’n 20 seconden', 'Zo’n 15 seconden, de halve cyclus', 'Zo’n 10 seconden', 'Eén à twee seconden'],
          answer: 'Eén à twee seconden',
          why: 'Vullen gaat snel; het grootste deel van de cyclus wacht je tot het product genoeg is afgekoeld om eruit te duwen.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Wat er in een cyclus gebeurt',
          teach: [
            'De cyclustijd is de tijd van het ene sluiten van de matrijs tot het volgende. Een typische cyclus van 30 seconden: matrijs sluiten 2 s, inspuiten 1,5 s, nadruk 6 s, koelen 15 s, matrijs openen 2 s, uitwerpen en uitnemen 3,5 s.\n\nKoelen is vaak 50 tot 80% van de cyclus. Het product moet stijf genoeg zijn om zijn vorm te houden als de uitwerppennen het eruit duwen. Je hoort het op de vloer: een korte sis van het inspuiten, dan een lange stilte.',
          ],
          why: [
            'Vullen en openen gaan snel, maar de kunststof moet stijf worden voordat de pennen het product eruit duwen. De warmte verlaat het product maar langzaam via het koude staal, dus koelen is het grootste deel van de cyclus.',
          ],
          simpler: [
            'Denk aan het verven van een deur. Het verven zelf gaat snel, maar het wachten tot de verf droog is, duurt veel langer. Dat wachten bepaalt wanneer je verder kunt, en zo bepaalt het koelen de cyclus.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'wall',
          title: 'Koeltijd en wanddikte',
          teach: [
            'De koeltijd groeit met het kwadraat van de wanddikte, omdat kunststof warmte slecht geleidt en de warmte door de hele wand naar buiten moet. Een twee keer zo dikke wand vraagt ruwweg vier keer zoveel koeltijd.\n\nDaarom vechten ontwerpers voor dunne, gelijkmatige wanden, en kan één dikke bus, een massief nokje voor een schroef, de cyclus van het hele product bepalen. Ook de matrijstemperatuur telt mee, hoe warm het staal gehouden wordt, en de koelkanalen: gaten door het staal waar water doorheen stroomt.',
          ],
          why: [
            'Kunststof geleidt warmte slecht, dus de warmte moet door de hele wand naar het koude staal. Een dikkere wand heeft meer warmte en een langere weg, en samen laten die de tijd met het kwadraat groeien.',
          ],
          simpler: [
            'Denk aan een laag ijs op de stoep. Een dun laagje is snel weg, maar een dikke laag blijft veel langer liggen, omdat de warmte door de hele laag moet. Zo kost een dikke wand veel meer koeltijd.',
          ],
          ask: ['r1'],
        },
        {
          id: 'output',
          title: 'Output per uur',
          teach: [
            'Output per uur = 3.600 seconden / cyclustijd × aantal holtes, waarbij een holte één productvormige ruimte in de matrijs is. Een 4-voudige matrijs op 24 seconden geeft 3.600 / 24 × 4 = 600 stuks per uur.\n\nMeer holtes betekent meer stuks per cyclus, maar ook een grotere, duurdere matrijs en een grotere pers. Is één holte beschadigd, dan wordt die vaak dichtgezet en draait de matrijs op de andere drie: 25% minder output.',
          ],
          why: [
            'Elke cyclus levert één shot, en in elk shot zit één product per holte. De output volgt dus uit hoe vaak je schiet en hoeveel holtes je daarbij vult.',
          ],
          simpler: [
            'Denk aan een lift die telkens meerdere mensen meeneemt. Hoeveel mensen per uur boven komen, hangt af van hoe vaak de lift rijdt en hoeveel er elke keer in passen. Zo werkt de output van een matrijs.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'commercial',
          title: 'De cyclus is een prijs',
          teach: [
            'Cyclustijd is een commercieel getal. De verkoopprijs van een product is berekend met een cyclustijd. Loopt de echte cyclus 10% langzamer, dan heeft de pers 10% meer uren nodig voor dezelfde producten, en kan de marge verdwijnen.\n\nZegt iemand dat een matrijs “op 28 seconden loopt”, vraag dan welke: de gecalculeerde cyclus uit de prijs, de ingestelde op de machine, of het gemiddelde dat een week lang echt gehaald is.',
          ],
          why: [
            'De prijs per product is berekend op een aantal machine-uren per stuk. Gaat de echte cyclus langzamer, dan kost elk product meer machinetijd terwijl de prijs gelijk blijft, en dat verschil komt uit de marge.',
          ],
          simpler: [
            'Denk aan een verhuisbedrijf dat een vaste prijs afspreekt en rekent op een aantal uren. Gaat het inpakken trager, dan kost elke verhuizing meer uren en blijft de prijs gelijk, dus de winst slinkt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'hidden',
          title: 'Verstopte seconden',
          teach: [
            'De machine weet niet wanneer het product koel genoeg is; de koeltijd is een vast aantal seconden dat de insteller, de technicus die de pers instelt, intikt. Instellers zetten er dus vaak een paar seconden “voor de zekerheid” bij, en halen die er nooit meer af.\n\nAndere verstopte tijd: een matrijs die verder opengaat dan nodig, een robotarm die wacht, of een hete plek, een stuk staal waar het water niet komt. Een scherpe vraag: “Wat begrenst deze cyclus, en heeft iemand al geprobeerd er een seconde af te halen?”',
          ],
          why: [
            'De pers kent de temperatuur van het product niet, dus de koeltijd is een getal dat iemand intikt. Een zekerheidsmarge geeft nooit een storing, dus die seconden blijven staan tot iemand ernaar vraagt.',
          ],
          simpler: [
            'Denk aan een eierwekker die je steeds iets langer zet voor de zekerheid. Het ei is allang klaar, maar niemand merkt het, dus de wekker blijft zo staan. Zo blijft een koeltijd te lang staan.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cap',
          title: 'Een flessendop dunner maken',
          example: {
            kind: 'worked',
            text: 'Een 2-voudige matrijs voor een flessendop loopt op 20 seconden: 3.600 / 20 × 2 = 360 doppen per uur. Koelen is 12 van de 20 seconden. De dikste wand is 3 mm. De ontwerper kan die naar 2,4 mm brengen.\n\nKoeltijd schaalt met het kwadraat van de dikte: (2,4 / 3)² = 0,64, dus de koeltijd zakt van 12 naar zo’n 7,7 seconden en de cyclus naar zo’n 15,7 seconden. De output stijgt naar 3.600 / 15,7 × 2 ≈ 459 per uur, ruim een kwart meer, op dezelfde machine.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Hij is koeltijd-gelimiteerd. Haal een millimeter uit die wand en we winnen seconden.” (Koeltijd-gelimiteerd: het koelen bepaalt de cyclus, niet de machine.)',
      recall: [
        {
          q: 'Een matrijs voor wasknijpers maakt per keer (per cyclus) heel veel knijpers tegelijk. Een cyclus duurt een halve minuut. Een inkoper zegt: “Dus elke knijper kost een halve minuut op de pers.” Wat zeg je hem?',
          options: ['Klopt: een knijper moet een halve minuut afkoelen', 'Het is meer: de knijpers worden na elkaar gevuld', 'Het is minder: de knijpers uit één keer delen die tijd', 'Het is minder: het koelen telt niet mee als perstijd'],
          answer: 'Het is minder: de knijpers uit één keer delen die tijd',
          why: 'In één cyclus komt er uit elke holte van de matrijs een knijper. Samen kosten ze een halve minuut, dus per knijper is het maar een klein deel daarvan. Daarom kijk je naar de cyclustijd én het aantal holtes. Koelen telt wel mee, want de pers is dan bezet.',
        },
        {
          q: 'Een ontwerper zet in een deksel met een dunne wand een massief nokje voor een schroef. Welk deel bepaalt de koeltijd van het hele product?',
          hint: 'Warmte moet van het midden naar het staal. Vergelijk die weg op elke plek in het deksel.',
          options: ['Het gemiddelde van de wanden', 'Het massieve nokje: het dikste deel moet stijf zijn', 'De dunne wand: daar zit het grootste deel van de kunststof', 'De kolommen van de pers'],
          answer: 'Het massieve nokje: het dikste deel moet stijf zijn',
          why: 'Het product mag er pas uit als het dikste deel stijf genoeg is. Een massief nokje koelt veel langzamer dan de dunne wand eromheen.',
        },
        {
          q: 'Een spuitgietpers maakt steeds hetzelfde rondje: kunststof inspuiten, laten koelen, de matrijs openen en het product uitwerpen. Wat duurt meestal het langst?',
          options: ['Inspuiten', 'Matrijs openen', 'Koelen', 'Uitwerpen'],
          answer: 'Koelen',
          why: 'Kunststof geeft haar warmte maar langzaam af, en het product moet stijf zijn voordat de pennen het eruit duwen. Dat wachten kost vaak 50 tot 80% van de cyclus. Wie een pers sneller wil maken, kijkt dus eerst naar het koelen.',
        },
        {
          q: 'De prijs van een product is berekend met een cyclus van 30 seconden, maar op de pers duurt de cyclus 36 seconden. Waarom kost dat de spuitgieter geld?',
          options: ['Er gaat meer perstijd in elk product, bij dezelfde prijs', 'De langere cyclus maakt de kunststof per product duurder', 'De pers verbruikt er per uur minder stroom door', 'De matrijs slijt er sneller van door de extra tijd'],
          answer: 'Er gaat meer perstijd in elk product, bij dezelfde prijs',
          why: 'Elk product houdt de pers 36 in plaats van 30 seconden bezet, terwijl de klant voor 30 betaalt.',
        },
        {
          q: 'Een insteller heeft jaren geleden de koeltijd van een matrijs “voor de zekerheid” verlengd. Je wilt weten of de pers sneller kan. Welke vraag levert het meeste op?',
          options: ['Welke insteller heeft de koeltijd ingesteld?', 'Kan de matrijs op een grotere pers draaien?', 'Is er een goedkopere kunststof voor dit soort product?', 'Wat houdt de cyclus zo lang, en is korter al geprobeerd?'],
          answer: 'Wat houdt de cyclus zo lang, en is korter al geprobeerd?',
          why: '“Voor de zekerheid” betekent dat niemand heeft gemeten of het nodig is. De vraag wat de cyclus zo lang maakt, laat zien of koelen echt de beperking is, en dus waar tijd te winnen valt. Wie het deed, levert geen seconde op.',
        },
        {
          q: 'Een ontwerper wil de wand van een product dunner maken, van 3 naar 2 mm. Een collega zegt dat de koeltijd dan twee derde wordt. Wat zeg je?',
          hint: 'Warmte gaat van het midden naar het staal. Een dunnere wand verandert de weg én de hoeveelheid warmte. Wat volgt daaruit?',
          options: ['Dat klopt: de wand is twee derde, dus de koeltijd ook', 'Nee: de koeltijd daalt met het kwadraat, tot zo’n 45%', 'Nee: de koeltijd verandert niet door de wanddikte', 'Nee: de koeltijd daalt met de wortel, tot zo’n 80%'],
          answer: 'Nee: de koeltijd daalt met het kwadraat, tot zo’n 45%',
          why: 'De koeltijd volgt het kwadraat van de dikte: (2 / 3)² is ongeveer 0,44. Een derde dunner geeft dus meer dan een derde winst.',
        },
      ],
      practice: [
        {
          q: 'Eén cyclus van een spuitgietpers heeft vier fasen. Wat gebeurt er in elke fase?',
          kind: 'match',
          pairs: [
            ['Inspuiten', 'De smelt vult de holte snel'],
            ['Nadruk', 'Perst smelt na tegen de krimp'],
            ['Koelen', 'Het product wordt stijf genoeg om eruit te gaan'],
            ['Uitwerpen', 'Pennen duwen het product uit de matrijs'],
          ],
          why: 'Kunststof krimpt als ze afkoelt. Daarom perst de pers na het vullen nog wat bij: de nadruk. Pas als het product stijf genoeg is, mogen de pennen duwen, anders buigt het. Het koelen duurt meestal het langst.',
        },
        {
          q: 'Je wilt met één matrijs meer producten per uur maken. Wat helpt daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Meer holtes in dezelfde matrijs', 'Een dunnere wand, met een kortere koeltijd', 'Een koeltijd die er extra bij wordt gezet', 'Een kortere cyclustijd'],
          answers: ['Meer holtes in dezelfde matrijs', 'Een dunnere wand, met een kortere koeltijd', 'Een kortere cyclustijd'],
          why: 'Output is shots per uur keer holtes. Meer holtes, een kortere cyclus en een dunnere wand die korter hoeft te koelen verhogen hem; extra koeltijd verlaagt hem.',
        },
      ],
      situation: {
        scene: 'Je bent bij een spuitgieter met een capaciteitsprobleem. Volgens het ERP, het planningssysteem, loopt matrijs 4411 op 22 seconden.\n\nDe operators zeggen dat hij al maanden op 26 seconden draait “vanwege kromtrekken”: de producten buigen nadat ze eruit komen.',
        ask: 'Wat vraag je, en waarom doet het ertoe?',
        model: 'Op welke cyclus hebben we dit product gecalculeerd, en wat is de gemiddelde echte cyclus van de afgelopen weken? Vier seconden op 22 is 18% meer machinetijd per product, oftewel zo’n 15% minder output dan gepland, dus zowel de capaciteitsplanning als de marge kloppen niet.\n\nEn wie heeft die extra koeltijd bepaald? Lost die het kromtrekken op, of verstopt die een koelprobleem in de matrijs, zoals een verstopt koelkanaal?',
        rubric: [
          'Maakt onderscheid tussen gecalculeerde, ingestelde en echte cyclustijd',
          'Maakt de impact concreet: zo’n 15% minder output, 18% meer machine-uren, minder marge',
          'Vraagt naar de oorzaak in plaats van extra koeltijd als blijvend te accepteren',
        ],
      },
      sayIt: 'Leg een collega van sales in 60 seconden uit waarom koeltijd en wanddikte de prijs van een kunststof product bepalen.',
      terms: [
        { term: 'Cyclustijd', def: 'De tijd van één volledige spuitgietcyclus, van sluiten tot het volgende sluiten.' },
        { term: 'Holte', def: 'Eén productvormige ruimte in de matrijs (Engels: cavity); een 4-voudige matrijs maakt 4 stuks per shot.' },
        { term: 'Koeltijd', def: 'De tijd dat het product in de gesloten matrijs stolt; groeit met het kwadraat van de wanddikte.' },
        { term: 'Bus', def: 'Een massief nokje op een product, bijvoorbeeld voor een schroef; dik, dus traag om af te koelen.' },
        { term: 'Koelkanalen', def: 'Gaten door het staal van de matrijs waar water doorheen stroomt om de warmte af te voeren.' },
      ],
    },
    {
      id: 'eng.moulding.cooling',
      gist: 'Naast de wanddikte bepalen matrijstemperatuur en turbulente waterstroming de koeling; vind het echte minimum door de koeltijd stapsgewijs te verlagen en te meten.',
      film: 'eng.moulding.cooling',
      title: 'Koelen: wat de insteller kan veranderen',
      pre: [
        {
          q: 'Een insteller verlaagt de temperatuur van de matrijs van 60 naar 30 °C, zodat het product sneller koel is. Welk risico neemt hij?',
          options: ['Geen: een koudere matrijs geeft hetzelfde product, maar sneller', 'De kunststof verbrandt, doordat ze langer in de matrijs blijft', 'De pers kan de matrijshelften minder goed dichthouden', 'Het product wordt dof en houdt spanning, dus het kan later scheuren'],
          answer: 'Het product wordt dof en houdt spanning, dus het kan later scheuren',
          why: 'De buitenkant stolt meteen tegen het koude staal, terwijl de rest nog stroomt. Zo krijgt het oppervlak geen tijd om glad te worden en blijft er spanning in het product zitten. De tijdwinst kun je dus terugbetalen in afkeur.',
        },
      ],
      parts: [
        {
          id: 'eject',
          title: 'Wanneer het product eruit mag',
          teach: [
            'Een product mag de matrijs uit zodra het dikste deel stijf genoeg is om eruit geduwd te worden zonder te vervormen. De temperatuur waarbij dat zo is, heet de uitwerptemperatuur (ook wel ontvormtemperatuur), een waarde die de materiaalleverancier in het datablad geeft.\n\nDrie dingen bepalen hoe snel het product daar komt: de wanddikte, die in het kwadraat telt; de matrijstemperatuur, hoe warm het staal gehouden wordt; en hoe goed het water de warmte afvoert. De insteller regelt de laatste twee.',
          ],
          why: [
            'Het product wordt pas stijf als het dikste deel onder de uitwerptemperatuur is. De warmte moet via de wand naar het koude staal en het water, dus wanddikte, staaltemperatuur en wateraanvoer bepalen samen hoe snel dat gaat.',
          ],
          simpler: [
            'Denk aan een vers koekje dat zacht is en doorbuigt als je het van de plaat tilt. Je wacht tot ook de dikste koekjes stevig genoeg zijn om op te pakken. Zo wacht de matrijs tot het dikste deel stijf is.',
          ],
          ask: ['r0'],
        },
        {
          id: 'mouldtemp',
          title: 'De matrijstemperatuur',
          teach: [
            'De matrijstemperatuur stel je in op een temperatuurregelaar: een kast naast de pers die water, of olie, verwarmt of koelt en door de koelkanalen pompt. Kouder staal koelt sneller, maar niet gratis.\n\nTe koud geeft een dof oppervlak, zichtbare vloeilijnen en ingevroren spanning. Semi-kristallijne kunststoffen zoals PA kunnen dan in de matrijs niet al hun kristallen vormen, en krimpen dagen later nog. Daarom geeft het datablad een matrijstemperatuur, voor PA6 bijvoorbeeld 80 °C.',
          ],
          why: [
            'Kouder staal haalt de warmte sneller weg, maar een te koude wand laat de buitenlaag meteen stollen. Dat geeft een dof oppervlak en ingevroren spanning, en bij PA hebben de kristallen te weinig tijd om zich te vormen.',
          ],
          simpler: [
            'Denk aan chocolade die je op een koude plaat giet. De buitenkant stolt meteen en wordt dof, en er blijft spanning in zitten. Te koud afkoelen heeft dus een prijs, ook al gaat het snel.',
          ],
          ask: ['r3'],
        },
        {
          id: 'flow',
          title: 'Water dat goed stroomt',
          teach: [
            'Het water moet hard genoeg stromen voor turbulente stroming: wervelend in plaats van in laagjes glijdend, want wervelend water voert veel beter warmte af. Kalkaanslag in de kanalen werkt als isolatie.\n\nEen goede check: het water komt er maar een paar graden warmer uit dan het erin ging. Een groot verschil betekent te weinig doorstroming. Hete plekken, plekken waar het water niet komt, zoals een lange kern zonder kanaal erin, bepalen de cyclus van het hele product.',
          ],
          why: [
            'In water dat in laagjes glijdt, neemt alleen de laag langs de wand warmte op. Wervelend water mengt koud en warm door elkaar, dus er komt steeds nieuw koud water bij de wand en het voert veel meer warmte af.',
          ],
          simpler: [
            'Denk aan een pan water op het vuur. Zonder roeren warmt alleen de laag onderin op. Met een lepel mengt alles door elkaar en komt de warmte overal aan. Wervelend koelwater voert warmte zo veel beter af.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'steps',
          title: 'De koeltijd stap voor stap',
          teach: [
            'Instellers zetten er vaak seconden koeltijd “voor de zekerheid” bij. De nette manier om het echte minimum te vinden: verlaag de koeltijd in kleine stapjes, bijvoorbeeld een seconde, en meet bij elke stap de kritische maat of het kromtrekken, nadat de producten op kamertemperatuur zijn.\n\nDe laatste stap waarbij alles binnen de tolerantie valt, plus een kleine marge, wordt de instelling. Leg die vast met de reden, zodat niemand de seconden er zonder data weer bij zet.',
          ],
          why: [
            'Zonder meting is elke extra seconde een gok. Door stap voor stap te verlagen, vind je de grens waar de maat net buiten de tolerantie valt, en met een kleine marge daarvoor heb je het echte minimum.',
          ],
          simpler: [
            'Denk aan de verwarming thuis. Je zet de thermostaat stap voor stap lager tot het te koud wordt, en kiest dan de laatste stand waarbij het nog fijn was. Zo zoek je ook de laagste koeltijd.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'minimum',
          title: 'Een matrijs met vier holtes',
          example: {
            kind: 'worked',
            text: 'Een 4-voudige matrijs draait een cyclus van 24 seconden met 14 seconden koelen: 3.600 / 24 × 4 = 600 stuks per uur. De insteller verlaagt het koelen in stappen van een seconde en meet de kritische lengte van elke stap na 24 uur. Op 11 seconden zijn alle producten goed; op 10 seconden valt de lengte buiten de tolerantie.\n\nZe zet 11,5 seconden. De cyclus wordt 24 − 2,5 = 21,5 seconden en de output 3.600 / 21,5 × 4 ≈ 670 stuks per uur: zo’n 12% meer op dezelfde pers en matrijs.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat instellers zeggen: “Het water komt er acht graden warmer uit dan het erin gaat. Dat circuit zit half dicht; eerst ontkalken, dan pas aan de koeltijd zitten.”',
      recall: [
        {
          lintOk: 'Screw speed and metering stroke are real setter settings, only not the ones that stiffen the part sooner.', q: 'Een product mag de matrijs uit zodra het dikste deel stijf genoeg is. Welke twee dingen kan de insteller zelf veranderen om dat sneller te bereiken?',
          options: ['De wanddikte en het gewicht van het ingespoten shot', 'De schroefsnelheid en de doseerslag', 'De sluitkracht en de holtedruk', 'De matrijstemperatuur en de waterstroming'],
          answer: 'De matrijstemperatuur en de waterstroming',
          why: 'De wanddikte ligt vast in het ontwerp. De insteller regelt de matrijstemperatuur en de doorstroming van het koelwater.',
        },
        {
          q: 'Uit de matrijs komen warme kunststof producten. De insteller legt ze eerst weg en meet ze pas als ze op kamertemperatuur zijn. Waarom?',
          options: ['Warme producten zijn te zacht om te meten', 'De meetmachine werkt goed bij kamertemperatuur', 'Ze krimpen en vervormen nog tijdens het afkoelen', 'Het datablad schrijft kamertemperatuur voor bij de maten'],
          answer: 'Ze krimpen en vervormen nog tijdens het afkoelen',
          why: 'Een warm product is nog niet uitgekrompen. De maat die je meteen meet, klopt niet met de maat die de klant krijgt.',
        },
        {
          q: 'Door een matrijs stroomt water om het product te koelen. Het komt er veel warmer uit dan het erin ging. Waar wijst dat op?',
          options: ['Te weinig doorstroming, door kalk of een knik', 'De matrijstemperatuur staat te laag ingesteld', 'De koeling werkt goed en neemt veel warmte mee', 'De smelttemperatuur staat te hoog ingesteld'],
          answer: 'Te weinig doorstroming, door kalk of een knik',
          why: 'Bij genoeg doorstroming warmt het water maar een paar graden op. Een grote stijging lijkt op goede koeling, maar betekent dat het water te langzaam stroomt om de warmte weg te krijgen.',
        },
        {
          q: 'Het datablad van nylon (PA) vraagt een vrij warme matrijs. Waarom is dat?',
          options: ['Zodat de verwarmingsbanden langer meegaan', 'Anders krimpt het product later nog na', 'Zodat de producten mooier kleuren', 'Om per product energie te besparen'],
          answer: 'Anders krimpt het product later nog na',
          why: 'PA is semi-kristallijn; kristallen die zich niet in de matrijs vormen, vormen zich later, en dan krimpt het product in het magazijn.',
        },
        {
          q: 'Bij een proef waren alle producten op 11 seconden koelen nog goed, op 10 seconden niet meer. Je zet de koeltijd daarom op 11,5 seconden. Wat schrijf je op de instelkaart?',
          options: ['Het getal zonder meer, de rest staat in het hoofd van de insteller', 'De waarde, met de reden erbij en de gegevens van de proef', 'De laagste koeltijd waarbij een product nog uit de matrijs kwam', 'De koeltijd van de vorige matrijs voor hetzelfde product'],
          answer: 'De waarde, met de reden erbij en de gegevens van de proef',
          why: 'Met de reden en de metingen erbij kan niemand de seconden er zonder data weer bij zetten.',
        },
      ],
      practice: [
        {
          q: 'Water door kanalen in de matrijs voert de warmte van het product af. Wat betekent elk van deze dingen voor dat koelen?',
          kind: 'match',
          pairs: [
            ['Water komt veel warmer uit', 'Te weinig doorstroming'],
            ['Een lange kern zonder kanaal', 'Een hete plek die de cyclus bepaalt'],
            ['Kalkaanslag in de kanalen', 'Isolatie die warmte tegenhoudt'],
            ['Wervelend water', 'Voert veel beter warmte af dan laagjes water'],
          ],
          why: 'Water dat langzaam stroomt, wordt heet en neemt daarna weinig warmte meer op. Wervelend water brengt steeds koel water langs het staal. Kalk werkt als een jas om de warmte heen, en waar geen kanaal loopt, moet de warmte een lange weg door het staal.',
        },
        {
          q: 'Je wilt weten hoe kort een kunststof product in de matrijs mag koelen zonder dat de maat fout wordt. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['De koeltijd in een kleine stap verlagen', 'De producten van die proef op kamertemperatuur laten komen', 'De belangrijkste maat van die afgekoelde producten meten', 'De laatste koeltijd met een goede maat vastleggen, plus een kleine marge'],
          why: 'Verlagen, afkoelen en meten herhaal je tot de maat net buiten tolerantie valt; dan leg je de laatste goede stap met marge vast.',
        },
      ],
      situation: {
        scene: 'Je loopt een gemba walk met de productiemanager. Een matrijs voor een PA6-behuizing draait met de temperatuurregelaar op 40 °C. De insteller zegt: “Kouder is sneller, en bij de pers zijn de producten goed.”\n\nDe klant heeft geklaagd over behuizingen die na een week op voorraad niet meer passen.',
        ask: 'Wat vraag je?',
        model: 'Welke matrijstemperatuur vraagt het datablad van dit PA6? Staat daar rond 80 °C, dan houden we de kristalvorming in de matrijs misschien tegen, en krimpen de behuizingen in het magazijn na. Dat past bij de klacht.\n\nKunnen we behuizingen meten bij de pers, na 24 uur en na een week, bij beide instellingen? Dan zien we of de seconden die we winnen ons producten bij de klant kosten.',
        rubric: [
          'Koppelt een koude matrijs aan nakrimp bij PA',
          'Legt de instelling naast het datablad',
          'Stelt voor maten in de tijd te meten bij beide instellingen',
        ],
      },
      sayIt: 'Leg een operator in 60 seconden uit waarom je de koeltijd vindt door te meten, niet op gevoel.',
      terms: [
        { term: 'Uitwerptemperatuur', def: 'De temperatuur waarbij het product stijf genoeg is om zonder vervormen uitgeworpen te worden; staat in het datablad.' },
        { term: 'Matrijstemperatuur', def: 'Hoe warm het staal van de matrijs gehouden wordt door het water of de olie in de koelkanalen.' },
        { term: 'Temperatuurregelaar', def: 'De kast naast de pers die water of olie verwarmt of koelt en door de matrijs pompt.' },
        { term: 'Turbulente stroming', def: 'Wervelende waterstroming in een kanaal; voert veel beter warmte af dan trage stroming in laagjes.' },
      ],
    },
    {
      id: 'eng.moulding.cavities',
      gist: 'Meer holtes verhogen de output maar vragen een duurdere matrijs en grotere pers; vergelijk op kosten per stuk en let op de vulbalans.',
      film: 'eng.moulding.cavities',
      title: 'Meer holtes of een snellere cyclus',
      pre: [
        {
          lintOk: 'Clamp force is the press figure a learner may think is needed; the sum only needs cavities and cycle time.', q: 'Een 6-voudige matrijs draait een cyclus van 36 seconden; een 4-voudige voor hetzelfde product 18 seconden. Welke maakt meer stuks per uur?',
          options: ['De 6-voudige: die heeft meer holtes', 'Dat zie je pas met de sluitkracht erbij', 'Ze maken er evenveel', 'De 4-voudige: 800 tegen 600 per uur'],
          answer: 'De 4-voudige: 800 tegen 600 per uur',
          why: '3.600 / 18 × 4 = 800 en 3.600 / 36 × 6 = 600 stuks per uur.',
        },
      ],
      parts: [
        {
          id: 'cost',
          title: 'Meer holtes: output en prijs',
          teach: [
            'Output kan op twee manieren groeien: meer holtes per shot, of een kortere cyclus. Meer holtes zijn zelden gratis in tijd: een groter shot doseert en vult langer, en de grotere matrijs vraagt een grotere pers met een hoger uurtarief.\n\nDe matrijsprijs stijgt met elke holte, wel minder dan evenredig, want het matrijsframe, het stalen frame waarin de holtes zitten, en het ontwerp worden gedeeld. Dus vergelijkt de engineer de opties op kosten per stuk over het verwachte volume, niet op output alleen.',
          ],
          why: [
            'Een holte erbij geeft meer stuks per shot, maar het shot wordt groter. Het doseert en vult langer, de matrijs wordt groter en de pers zwaarder, dus de winst per stuk reken je over het hele volume uit.',
          ],
          simpler: [
            'Denk aan een ijsblokjesbakje met veel vakjes. Meer vakjes geven meer blokjes per keer, maar het bakje is groter en past slecht in het vriesvak. Je kijkt dus naar wat elk blokje kost, niet alleen naar hoeveel er uitkomen.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'balance',
          title: 'Vulbalans',
          teach: [
            'In een meervoudige matrijs hoort elke holte op hetzelfde moment met dezelfde druk vol te lopen: vulbalans. Een natuurlijk gebalanceerde aanspuiting geeft elke holte dezelfde vloeiweg, bijvoorbeeld in een H-patroon, waarbij het verdeelkanaal zich in tweeën splitst en daarna weer in tweeën.\n\nSlechte balans zie je aan verschillende productgewichten. De holte die het eerst vol is, wordt hard nagedrukt en kan braam geven; de laatste kan onvolledig zijn of inzakken. Weeg dus de producten per holte: de spreiding laat zien hoe gebalanceerd de matrijs is.',
          ],
          why: [
            'De smelt kiest de weg van de minste weerstand. Heeft elke holte dezelfde vloeiweg, dan vullen ze tegelijk; anders is de ene holte al vol en wordt hard nagedrukt terwijl de andere nog vult.',
          ],
          simpler: [
            'Denk aan een tuinsproeier die water naar meerdere slangen verdeelt. Zijn de slangen even lang, dan komt overal tegelijk water. Is een slang langer, dan blijft die achter. Zo vult elke holte tegelijk als de vloeiwegen gelijk zijn.',
          ],
          ask: ['r2'],
        },
        {
          id: 'hot',
          title: 'Heetkanaal en naaldsluiting',
          teach: [
            'Een heetkanaal, het verwarmde verdeelblok dat de kunststof vloeibaar houdt tot aan de holtes, scheelt aanspuitmateriaal en vaak cyclustijd. Elke spuitmond heeft zijn eigen verwarmingszone, dus de insteller kan de balans bijsturen met temperatuur.\n\nEen naaldsluiting gaat verder: een naald in elke spuitmond opent en sluit het aanspuitpunt op commando. Dat geeft een strak aanspuitpunt op het product en controle over wanneer elke holte vult.',
          ],
          why: [
            'Een heetkanaal houdt de kunststof tot aan de holte vloeibaar, dus er stolt geen aanspuiting die je moet weggooien of opnieuw smelten. Een naald maakt het sluiten van elk punt een commando in plaats van bevriezen.',
          ],
          simpler: [
            'Denk aan een thermoskan met een kraantje. Het water blijft warm tot je inschenkt, en het kraantje gaat open en dicht wanneer jij dat wilt. Zo houdt een heetkanaal de kunststof warm, en laat een naald het punt op commando open.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'family',
          title: 'Familiematrijs en risico',
          teach: [
            'Een familiematrijs maakt verschillende producten in één shot, zoals een deksel en een bak. Handig voor een set die altijd samen besteld wordt, maar de producten vullen zelden gelijk, en heeft één product een probleem of is het in andere aantallen nodig, dan lijdt de hele matrijs eronder.\n\nMeer holtes is ook meer risico in één matrijs. Raakt één holte beschadigd, dan zet je hem dicht en draai je op de rest: een 8-voudige die er één verliest, draait op 7/8 van zijn output.',
          ],
          why: [
            'Alle holtes delen één shot en één cyclus, dus elk probleem met één holte raakt de hele matrijs. Producten van verschillende grootte vullen verschillend, en een holte die dicht moet, kost direct een deel van de output.',
          ],
          simpler: [
            'Denk aan een lunchbox met vakjes voor verschillende dingen. Valt de doos, dan raakt alles mee. Is een vakje kapot, dan kun je het niet gebruiken en heeft de doos minder ruimte. Zo raakt een probleem met een holte de hele matrijs.',
          ],
          ask: ['r0'],
        },
        {
          id: 'twomoulds',
          title: 'Twee matrijzen voor doppen',
          example: {
            kind: 'faded',
            text: 'Een klant wil 2 miljoen doppen per jaar. Optie A: een 4-voudige matrijs op 20 seconden, op een pers van € 60 per uur; matrijs € 80.000. Optie B: een 8-voudige op 24 seconden, op een grotere pers van € 75 per uur; matrijs € 140.000. Uurtarieven en prijzen zijn aannames.\n\nA maakt 3.600 / 20 × 4 = 720 doppen per uur, dus 2.000.000 / 720 ≈ 2.778 persuren: zo’n € 166.700 per jaar. B maakt 3.600 / 24 × 8 = 1.200 doppen per uur.',
            ask: 'Wat kost B per jaar aan persuren, en hoe snel verdient B de € 60.000 extra matrijskosten terug?',
            reveal: 'B heeft 2.000.000 / 1.200 ≈ 1.667 uur × € 75 = € 125.000 per jaar nodig: zo’n € 41.700 minder dan A. Terugverdientijd: 60.000 / 41.700 ≈ 1,4 jaar, zo’n 17 maanden. Bij dit volume wint B; bij een kwart van het volume zou het bijna zes jaar duren.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Holte drie loopt zwaar. Haal vijf graden van die spuitmond en weeg opnieuw.”',
      recall: [
        {
          q: 'Een matrijs maakt acht producten tegelijk, elk in een eigen holte. Eén holte raakt beschadigd en wordt dichtgezet. Wat gebeurt er met de output per uur?',
          options: ['De output daalt tot zeven achtste', 'De output daalt tot de helft', 'De output blijft gelijk, want de cyclus is hetzelfde', 'De output stijgt, want de pers wordt minder belast'],
          answer: 'De output daalt tot zeven achtste',
          why: 'De pers draait nog even snel, maar per keer komen er zeven producten uit in plaats van acht. Zo’n dichte holte valt niet op, want de pers staat niet stil. Toch wordt elk product duurder.',
        },
        {
          q: 'Voor een order kun je een matrijs kiezen die 4 of 8 producten tegelijk maakt. Die met 8 kost veel meer, maar levert meer per uur. Waarop vergelijk je de twee?',
          options: ['Op het aantal producten dat er per uur uitkomt', 'Op de prijs die je voor de matrijs betaalt', 'Op de kosten per product over de hele order', 'Op de tijd die de matrijs per cyclus nodig heeft'],
          answer: 'Op de kosten per product over de hele order',
          why: 'Bij een kleine order betaal je per product veel aan de dure matrijs, bij een grote order wint de kortere perstijd. Alleen de kosten per product tellen beide mee. Wie op prijs of op snelheid kiest, ziet de helft.',
        },
        {
          q: 'Een matrijs maakt acht producten tegelijk. Product 1 heeft steeds een dun randje te veel, product 8 is niet helemaal vol. Wat is de waarschijnlijke oorzaak?',
          options: ['De druk op de kunststof staat te hoog', 'De kunststof is te nat de pers in gegaan', 'Holte 1 loopt eerder vol dan holte 8', 'Er gaat per keer te weinig kunststof in'],
          answer: 'Holte 1 loopt eerder vol dan holte 8',
          why: 'De holte die het eerst vol is, krijgt daarna te veel druk; de laatste krijgt te weinig. Dat heet een slechte vulbalans. Te hoge druk verklaart alleen het randje, te weinig kunststof alleen het onvolle product. Nat materiaal raakt alle producten op dezelfde manier.',
        },
        {
          q: 'Een matrijs heeft een heetkanaal: de kunststof blijft vloeibaar tot bij de holtes. Daar komt een naaldsluiting bij. Wat voegt die toe?',
          options: ['Een koudkanaal als extra verdeelblok in de matrijs', 'Een tweede spuitunit naast de eerste', 'Extra sluitkracht voor de matrijs', 'Een naald die het aanspuitpunt op commando sluit'],
          answer: 'Een naald die het aanspuitpunt op commando sluit',
          why: 'De naald geeft een strak aanspuitpunt en laat de insteller bepalen wanneer elke holte vult.',
        },
        {
          q: 'Je laat een matrijs met acht holtes maken. Op de tekening loopt één recht kanaal langs de holtes: de eerste zit er vlakbij, de laatste ver weg. Welke vraag aan de matrijzenmaker is het belangrijkst?',
          options: ['Passen er langs dit kanaal ook nog extra holtes?', 'Is de laatste holte even snel vol als de eerste?', 'Kan het kanaal korter, zodat er minder afval is?', 'Kan de koeltijd langer, zodat de producten vlak blijven?'],
          answer: 'Is de laatste holte even snel vol als de eerste?',
          why: 'Loopt de eerste holte veel eerder vol, dan krijgt die een randje te veel en blijft de laatste onvol. Dat los je na de bouw moeilijk op. Vaak krijgt het kanaal daarom een vorm waarbij de weg naar elke holte even lang is. Meer holtes maken dit probleem juist groter.',
        },
      ],
      practice: [
        {
          lintOk: 'A worn check ring gives short shots too, so it is the real near miss next to fill balance.', q: 'Een matrijs heeft meerdere holtes. Je wilt weten of ze tegelijk en even vol raken. Wat wijst erop dat dat niet zo is? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De producten uit alle holtes wegen evenveel', 'De producten uit de ene holte zijn zwaarder dan uit de andere', 'De schroef geeft het ene shot minder dan het andere', 'Eén holte loopt over en een andere raakt niet vol', 'De weg van de kunststof naar elke holte is even lang'],
          answers: ['De producten uit de ene holte zijn zwaarder dan uit de andere', 'Eén holte loopt over en een andere raakt niet vol'],
          why: 'Een holte die eerder vol is, krijgt meer kunststof en wordt zwaarder of loopt over. De laatste komt tekort. Een lekkende schroef geeft ook schommelingen, maar dan van shot tot shot en in alle holtes tegelijk.',
        },
        {
          q: 'Een matrijs maakt meerdere producten tegelijk. De kunststof gaat door kanalen naar de holtes, de lege vormen. Wat doet elk van deze onderdelen?',
          kind: 'match',
          pairs: [
            ['Heetkanaal', 'Houdt de kunststof vloeibaar tot bij de holtes'],
            ['Naaldsluiting', 'Opent en sluit de ingang van een holte met een naald'],
            ['Kanalen in de vorm van een H', 'Geeft elke holte een even lange weg'],
            ['Familiematrijs', 'Maakt verschillende onderdelen in één keer'],
          ],
          why: 'In een warm kanaal stolt niets, dus er is geen afval. De naald bepaalt wanneer een holte vol mag lopen. Met even lange wegen raken alle holtes tegelijk vol. Dat lukt lastiger bij een familiematrijs, want daar is elke holte anders.',
        },
      ],
      situation: {
        scene: 'Je zit bij een offertebespreking van een spuitgieter. Sales wil een 16-voudige matrijs aanbieden voor een nieuwe dop, “want meer holtes is altijd goedkoper per stuk”.\n\nDe prognose is 600.000 doppen per jaar.',
        ask: 'Wat vraag je?',
        model: 'Hoeveel persuren besparen we bij 600.000 per jaar echt met 16 holtes tegenover, zeg, 8, en verdient die besparing de extra matrijskosten terug binnen de looptijd van het product?\n\nEn welk risico halen we binnen met 16: vulbalans over 16 holtes, een grotere pers, een langere vrijgave? Laten we de kosten per stuk van beide opties over het verwachte volume vergelijken voordat we offreren.',
        rubric: [
          'Koppelt het aantal holtes aan het volume',
          'Zet extra matrijskosten af tegen bespaarde persuren',
          'Noemt balans en risico van een grote meervoudige matrijs',
        ],
      },
      sayIt: 'Leg een salesmanager in 60 seconden uit waarom meer holtes niet altijd goedkoper is.',
      terms: [
        { term: 'Vulbalans', def: 'Alle holtes van een matrijs lopen op hetzelfde moment met dezelfde druk vol.' },
        { term: 'Naaldsluiting', def: 'Een heetkanaal-spuitmond met een naald die het aanspuitpunt op commando opent en sluit.' },
        { term: 'Familiematrijs', def: 'Een matrijs die verschillende producten in één shot maakt, zoals een deksel en een bak.' },
      ],
    },
    {
      id: 'eng.moulding.partcost',
      gist: 'De kostprijs bestaat uit materiaal, machine, matrijs en overig; bij kleine producten domineert meestal de machinepost, bij grote zware het materiaal.',
      title: 'Wat een spuitgietproduct kost',
      pre: [
        {
          q: 'Een klant wil een klein kunststof onderdeel, zoals een klemmetje, goedkoper hebben. Een grote pers maakt het. Waar zit bij zo’n klein product vaak het meeste geld in?',
          options: ['In de tijd dat de pers ervoor draait', 'In de verpakking waar het product in gaat', 'In de kleurstof die door de kunststof gaat', 'In de stroom om de kunststof te drogen'],
          answer: 'In de tijd dat de pers ervoor draait',
          why: 'Een klein product gebruikt weinig kunststof, maar elk product kost perstijd, en die tijd betaal je per uur.',
        },
      ],
      parts: [
        {
          id: 'posts',
          title: 'De vier kostenposten',
          teach: [
            'De kostprijs van een spuitgietproduct heeft vier hoofdposten. Materiaal: gewicht per stuk keer prijs per kg, plus afkeur. Machine: het machine-uurtarief, wat een uur perstijd kost inclusief operator, energie, afschrijving en vloerruimte, gedeeld door goede stuks per uur. Matrijs: de prijs verdeeld over de stuks die hij maakt. En de rest: verpakking, nabewerkingen, transport.\n\nDe module Kostprijs en investeringen legt uit hoe een uurtarief is opgebouwd; hier gebruiken we het.',
          ],
          why: [
            'Een product kost materiaal, perstijd en een deel van de matrijs. Elke post groeit met iets anders: gewicht, tijd of aantal stuks, dus je rekent ze apart uit en telt ze op.',
          ],
          simpler: [
            'Denk aan een kop koffie in een café. De bonen zijn het materiaal, de barista en de machine zijn de perstijd, en de huur van de zaak is de matrijs. De prijs van de kop is alle posten bij elkaar.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'size',
          title: 'Licht of zwaar product',
          teach: [
            'In goede stuks per uur zit de cyclustijd verstopt: 3.600 / cyclus × holtes × rendement. Het rendement dekt omstellen, opstartafkeur en storingen; een planner rekent bijvoorbeeld met 85%.\n\nBij kleine producten domineert dus meestal de machinepost, en elke seconde cyclus zie je terug in de prijs. Bij grote, zware producten zoals een krat neemt het materiaal het over, en wegen een paar gram wand zwaarder dan een seconde cyclus.',
          ],
          why: [
            'Machinekosten per stuk zijn het uurtarief gedeeld door het aantal goede stuks per uur. Bij een licht product maak je er veel per uur, dus elke seconde cyclus telt; bij een zwaar product weegt de kunststof zwaarder dan de tijd.',
          ],
          simpler: [
            'Denk aan een kopieerapparaat. Bij een kort briefje kost vooral de tijd aan het apparaat, bij een dik boek weegt het papier zwaarder. Zo domineert bij een licht product de machine, en bij een zwaar product het materiaal.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'mould',
          title: 'Matrijs en afkeur',
          teach: [
            'Matrijsafschrijving: de spuitgieter verdeelt de matrijskosten over een afgesproken aantal stuks, of de klant betaalt de matrijs apart en is eigenaar. Beide komen veel voor, dus vraag welke. Zit hij in de stuksprijs en vallen de volumes tegen, dan verdient de spuitgieter de matrijs nooit terug.\n\nAfkeur telt dubbel: verloren materiaal én verloren perstijd. Een afkeurpercentage van 3% maakt de hele kostprijs zo’n 3% duurder, niet alleen het materiaal.',
          ],
          why: [
            'De matrijs wordt terugverdiend door de stuks die erop worden gemaakt, dus tegenvallende volumes laten een gat. Afkeur kost de kunststof én de tijd waarin het is gemaakt, dus het telt op twee plekken.',
          ],
          simpler: [
            'Denk aan het inschrijfgeld van een sportschool. Je verdeelt het over alle bezoeken die je gaat doen. Ga je minder vaak, dan is elk bezoek duurder. Zo verdeelt een spuitgieter de matrijs over de verwachte stuks.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'questions',
          title: 'Vragen die ertoe doen',
          teach: [
            'Een manufacturing engineer of manager weegt welke post het meest beweegt voor de minste moeite: een seconde cyclus, een gram materiaal, een goedkoper type, of minder holtes in een goedkopere matrijs.\n\nVragen die geloofwaardig klinken: “Op welke cyclus en welk rendement is deze prijs berekend?”, “Zit de matrijs in de stuksprijs of wordt hij apart betaald?” en “Bij welk volume wordt deze offerte verliesgevend?”',
          ],
          why: [
            'Een stuksprijs is een som van posten, en elke post heeft een eigen drijfveer: de cyclustijd bepaalt de machinepost, het rendement de afkeur, het volume het aandeel van de matrijs. Verander één aanname en de bijbehorende post beweegt mee.',
          ],
          simpler: [
            'Denk aan de prijs van een groepsreis, berekend op een bepaald aantal deelnemers. Komen er minder, dan klopt de prijs niet meer. Daarom vraag je bij elke prijs op welke aannames die is gebaseerd.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pp',
          title: 'Een PP-product van 40 gram',
          example: {
            kind: 'faded',
            text: 'Een PP-product van 40 g draait in een 4-voudige heetkanaalmatrijs op een cyclus van 30 seconden. Neem aan: PP voor € 2,00 per kg, 3% afkeur, een machine-uurtarief van € 60, 85% rendement, en een matrijs van € 80.000 verdeeld over 1 miljoen stuks.\n\nDe materiaalkosten komen op zo’n € 0,082 per stuk en de matrijs op € 0,080. Er komen zo’n 408 goede stuks per uur uit de pers, dus de machine kost zo’n € 0,147 per stuk.',
            ask: 'Welke post is het grootst, en wat is dan de slimste eerste vraag om de kostprijs te verlagen?',
            reveal: 'Het totaal is zo’n € 0,31 per stuk en de machinetijd is ongeveer de helft. Een seconde cyclus is hier meer waard dan een gram kunststof; vraag dus eerst wat de cyclus begrenst en hoe het rendement van 85% is opgebouwd.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat een kostprijscalculator zegt: “Op dit product is een seconde cyclus een halve cent waard, een gram kunststof twee tiende cent. Begin bij de cyclus.”',
      recall: [
        {
          q: 'In de offerte van een spuitgieter staat een uurtarief voor de pers. Je klant vraagt wat hij daar allemaal mee betaalt. Welke kosten zitten erin?',
          options: ['De kunststof en de kleurstof die erin gaan', 'De aanschaf van de matrijs, de vorm voor zijn product', 'De operator, de stroom, de pers zelf en de ruimte', 'De verpakking, het nabewerken en het transport'],
          answer: 'De operator, de stroom, de pers zelf en de ruimte',
          why: 'Het tarief dekt alles wat doorloopt zolang de pers draait, welk product er ook op ligt. Kunststof, matrijs en verpakking horen bij dit ene product. Die staan daarom apart in de offerte.',
        },
        {
          q: 'Een spuitgieter betaalde een matrijs zelf en rekent per product een vast deel van die kosten door, berekend op een afgesproken aantal. De klant neemt veel minder af en betaalt niets bij. Wat gebeurt er met de matrijskosten?',
          options: ['Die verdient hij terug, maar met minder winst per product', 'Die verdient hij voor een deel niet meer terug', 'Die dalen mee, want de matrijs slijt nu veel minder', 'Die schuiven door naar het uurtarief van de pers'],
          answer: 'Die verdient hij voor een deel niet meer terug',
          why: 'Elk verkocht product betaalt een stukje van de matrijs. Worden het er minder, dan blijft er een stuk onbetaald, en minder slijtage geeft dat geld niet terug. Betaalt de klant de matrijs vooraf apart, dan loopt de spuitgieter dit risico niet.',
        },
        {
          q: 'Een fabriek maakt grote, zware kratten van kunststof. Welke post is meestal het grootste deel van de kosten per krat?',
          options: ['Machinetijd', 'Verpakking', 'Materiaal', 'Matrijs'],
          answer: 'Materiaal',
          why: 'In een zwaar krat zit veel kunststof, en die betaal je per kilo. Bij een klein product is het andersom: daar kost de tijd op de pers het meest. Wil je een krat goedkoper maken, kijk dan dus eerst naar het gewicht.',
        },
        {
          q: 'Een fabriek rekent uit wat één afgekeurd spuitgietproduct kost. De pers liep gewoon door en het product gaat weg als schroot. Welke kosten tel je op bij het verloren materiaal?',
          options: ['De tijd om de pers opnieuw in te stellen', 'De tijd om de oorzaak bij de pers te zoeken', 'De tijd om het materiaal te malen en te drogen', 'De tijd dat de pers bezig was met het product'],
          answer: 'De tijd dat de pers bezig was met het product',
          why: 'De pers was met het foute product net zo lang bezig als met een goed product, en voor het nieuwe product moet dat nog een keer. Instellen, zoeken of malen tel je mee als de pers ervoor stopte of als je het materiaal opnieuw gebruikt. Dat gebeurde hier niet.',
        },
        {
          q: 'Een spuitgieter geeft een stukprijs voor een klein, licht dopje. De matrijs betaal je apart. Je wilt weten of de grootste kostenpost in die prijs klopt. Wat vraag je?',
          options: ['Over hoeveel stuks is de matrijs verdeeld?', 'Met welk gewicht en welke kiloprijs is gerekend?', 'Met welke verpakking en welk transport is gerekend?', 'Met welke cyclustijd en welk rendement is gerekend?'],
          answer: 'Met welke cyclustijd en welk rendement is gerekend?',
          why: 'Bij een klein product zit het meeste geld in de perstijd, en die volgt uit de cyclustijd en het rendement. Bij een zwaar product, zoals een krat, vraag je eerst naar gewicht en kiloprijs. De matrijs zit hier niet in de stukprijs, dus die vraag controleert niets.',
        },
        {
          q: 'In de prijs per stuk van een product zit nu een deel van de matrijs. De klant wil de matrijs liever apart betalen en zelf bezitten. Wat verandert er aan de stukprijs?',
          options: ['De matrijspost verdwijnt uit de stukprijs, de rest blijft', 'Niets: een matrijs hoort in de stukprijs', 'Het materiaal wordt goedkoper, want er is minder afkeur', 'Niets: een matrijs hoort in de stuksprijs'],
          answer: 'De matrijspost verdwijnt uit de stukprijs, de rest blijft',
          why: 'Wordt de matrijs apart betaald, dan hoeft de spuitgieter hem niet over de stuks te verdelen. Materiaal en machine blijven.',
        },
      ],
      practice: [
        {
          q: 'De prijs van een spuitgietproduct bestaat uit vier posten. Bij de leverancier veranderen vier dingen, en elk maakt één post per stuk duurder. Welke post hoort bij welke verandering?',
          kind: 'match',
          pairs: [
            ['Materiaal', 'Elk product wordt een paar gram zwaarder, in dezelfde tijd'],
            ['Machine', 'Elk product moet langer afkoelen in de pers'],
            ['Matrijs', 'De klant stopt na de helft van het afgesproken aantal'],
            ['Overig', 'Elk product gaat voortaan apart in een zakje'],
          ],
          why: 'Kunststof betaal je per kilo. De pers betaal je per uur, dus langer koelen geeft minder stuks per uur en maakt elk stuk duurder. De matrijs koop je één keer: verdeel je die over minder stuks, dan draagt elk stuk meer. Zo zie je met welke post een leverancier een hogere prijs moet uitleggen.',
        },
        {
          q: 'Een klant bestelt 200.000 doppen. Een pers maakt met iedere slag (een shot) meerdere doppen tegelijk. De planner wil weten hoeveel uur dat duurt. In welke volgorde rekent hij?',
          kind: 'order',
          items: ['3.600 delen door de cyclustijd: de shots per uur', 'De shots per uur keer de holtes in de matrijs: de doppen per uur', 'Storingen en afkeur eraf: de goede doppen per uur', 'De bestelling delen door de goede doppen per uur'],
          why: 'De cyclustijd zegt hoe vaak de pers per uur een shot maakt, en elke holte geeft per shot één dop. Dat is de uitkomst op papier. Storingen en afkeur gaan daar nog af. Vergeet de planner dat, dan belooft hij een datum die de pers niet haalt.',
        },
      ],
      situation: {
        scene: 'Je zit bij de directeur van een spuitgieter. Een grote klant eist volgend jaar 5% korting op een clip die in hoge aantallen loopt.\n\nSales wil nee zeggen.',
        ask: 'Waar kijk je naar voordat je antwoordt?',
        model: 'Hoe is de kostprijs van de clip opgebouwd: materiaal, machinetijd en matrijs? Is de machinetijd de helft, dan kunnen twee seconden van de cyclus het grootste deel van die 5% opleveren zonder dat het onze marge kost.\n\nLaten we de echte cyclus en het rendement naast de calculatie leggen, het afkeurpercentage bekijken, en checken of de matrijs al is afgeschreven. Dan antwoorden we met cijfers, misschien met een lagere prijs in ruil voor een gezamenlijk cyclusproject.',
        rubric: [
          'Splitst de prijs in materiaal, machinetijd en matrijs',
          'Zoekt winst in cyclus en afkeur voordat er marge wordt weggegeven',
          'Checkt of de matrijs al is afgeschreven',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit waaruit de prijs van een spuitgietproduct bestaat.',
      terms: [
        { term: 'Machine-uurtarief', def: 'Wat een uur perstijd kost, inclusief operator, energie, afschrijving en vloerruimte.' },
        { term: 'Matrijsafschrijving', def: 'De prijs van de matrijs verdeeld over de stuks die hij maakt, als kosten per stuk.' },
        { term: 'Afkeurpercentage', def: 'Het deel van de gemaakte producten dat wordt afgekeurd; kost materiaal én perstijd.' },
      ],
    },
    {
      id: 'eng.moulding.materials',
      gist: 'Een matrijs is gemaakt voor de krimp van één kunststof; hygroscopische typen zoals PA en PC moeten eerst gedroogd, en maalgoed maakt kunststof zwakker.',
      figure: 'eng.moulding.dryer',
      title: 'Kunststoffen, drogen en maalgoed',
      pre: [
        {
          q: 'Nylon (PA) komt rechtstreeks uit een geopende zak. Wat is het grootste risico als je het zonder drogen verwerkt?',
          options: ['De kleur klopt niet', 'De matrijs wordt te heet', 'Niks, nylon komt droog van de leverancier', 'Brosse producten en zilverstrepen door vocht'],
          answer: 'Brosse producten en zilverstrepen door vocht',
          why: 'Nylon neemt vocht op uit de lucht; in de hete cilinder tast dat water de kunststof aan en geeft het stoomstrepen.',
        },
      ],
      parts: [
        {
          id: 'families',
          title: 'Vier gangbare kunststoffen',
          teach: [
            'Spuitgietkunststoffen zijn thermoplasten: ze smelten bij verwarmen en worden weer vast bij afkoelen, keer op keer, net als kaarsvet. Met vier kom je al een heel eind.\n\nPP (polypropeen): goedkoop, taai, bestand tegen chemicaliën; doppen, kratten, auto-interieurs. ABS: stijf, mooi oppervlak; behuizingen. PA (polyamide, beter bekend als nylon): sterk en hittebestendig, vaak glasgevuld, met korte glasvezels erdoor voor stijfheid; delen onder de motorkap. PC (polycarbonaat): helder en bijna onbreekbaar; lenzen en kappen.',
          ],
          why: [
            'De ketens van een thermoplast houden maar los aan elkaar vast. Warmte maakt ze beweeglijk, afkoelen zet ze weer vast, en dat kan telkens opnieuw.',
          ],
          simpler: [
            'Denk aan boter in een pan. Het smelt, wordt in de koelkast weer vast, en je kunt het opnieuw smelten zonder dat er iets verandert. Zo gedraagt een thermoplast zich, en daarom kun je dezelfde kunststof opnieuw verwerken.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'crystals',
          title: 'Amorf of semi-kristallijn',
          teach: [
            'Engineers delen kunststoffen in twee families. Amorfe kunststoffen zoals ABS en PC stollen als glas, met de moleculen kriskras door elkaar: ze krimpen weinig, zo’n 0,5%, en kunnen helder zijn.\n\nSemi-kristallijn zijn onder meer PP en PA. Die vormen bij het afkoelen piepkleine geordende kristallen: ze krimpen meer, vaak 1 tot 2%, en minder gelijkmatig, dus ze trekken makkelijker krom. Daarom maakt een matrijs voor ABS in PP niet de goede maat: het staal is groter gefreesd met de krimp van de geplande kunststof.',
          ],
          why: [
            'Bij kristalvorming pakken de ketens dichter op elkaar dan in een kluwen. Dat dichter pakken is extra krimp, en omdat het niet overal even snel gebeurt, krimpt het product ongelijk.',
          ],
          simpler: [
            'Denk aan spaghetti. Een kluwen door elkaar neemt meer ruimte in dan dezelfde spaghetti netjes naast elkaar. Kristallen zijn dat nette stapelen: de ketens pakken dichter, dus het product wordt kleiner. Dat gebeurt niet overal even snel, dus het kan krom trekken.',
          ],
          pictures: [
            { id: 'eng.moulding.materials.plastics', alt: 'Tabel van de vier veelgebruikte kunststoffen PP, ABS, PA en PC en waarvoor elk wordt gebruikt.' },
          ],
          ask: ['r5'],
        },
        {
          id: 'water',
          title: 'Water in de korrels',
          teach: [
            'Sommige kunststoffen zijn hygroscopisch: ze nemen water op uit de lucht. PA, PC, PET (de flessenkunststof) en PBT (voor stekkers en connectoren) moeten eerst gedroogd worden, meestal 2 tot 4 uur op 80 tot 120 °C (PET heter), in een droger die heel droge lucht door de korrels blaast.\n\nJe controleert het dauwpunt van die lucht, de temperatuur waarbij het vocht erin zou condenseren; −40 °C betekent heel droog. Nat materiaal geeft splay, zilverstrepen, en erger: zwakke producten die er goed uitzien maar later breken. PP neemt nauwelijks water op.',
          ],
          why: [
            'Water trekt in de korrels en komt in de hete cilinder vrij. Bij PA en PC tast het ook de ketens aan, dus een product kan er goed uitzien en toch brosser zijn.',
          ],
          simpler: [
            'Denk aan een zoutvaatje in een vochtige keuken. Het zout trekt water uit de lucht en klontert. Sommige kunststofkorrels doen hetzelfde, en dat water moet eruit voordat de korrels de hete cilinder in gaan.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'regrind',
          title: 'Maalgoed maakt zwakker',
          model: { id: 'eng.moulding.materials.regrind', after: 0 },
          teach: [
            'Maalgoed is kunststof die vermalen wordt en terug de trechter in gaat: aanspuitingen, de kanaaltjes kunststof die de holtes voedden, en afgekeurde producten. Dat bespaart materiaal, maar elke keer door de hete cilinder worden de lange moleculen wat korter, en wordt de kunststof zwakker.\n\nKlanten staan vaak een maximum toe, bijvoorbeeld 10 tot 25%, en sommige veiligheids- of medische producten niks. Een maalmolen naast de pers is normaal; een onduidelijke mengverhouding is een kwaliteitsrisico.',
          ],
          why: [
            'Elke ronde door de hete cilinder en langs de schroef knipt een deel van de lange ketens door. Kortere ketens houden minder kracht vast, dus meer maalgoed geeft zwakkere producten.',
          ],
          simpler: [
            'Denk aan papier dat van oud papier wordt gemaakt. Bij elke ronde worden de vezels korter, dus het papier wordt zwakker. Maalgoed werkt zo: de ketens worden korter bij elke ronde door de hete cilinder.',
          ],
          ask: ['r2'],
        },
        {
          id: 'colour',
          title: 'Kleur en wisselen',
          teach: [
            'Kleur komt meestal uit masterbatch: gekleurde korrels die er voor een paar procent bij gaan. Een kleurwissel betekent spoelen: nieuw materiaal door de cilinder duwen tot er geen oude kleur meer te zien is.\n\nDonker naar licht is het traagst; van zwart naar wit kan een uur en veel afval kosten. Goede planners plannen van licht naar donker. Waar engineers over steggelen: of een goedkopere kunststof van een andere leverancier “hetzelfde” is. Vraag om een proef en een vrijgegeven wijziging, nooit een stille wissel.',
          ],
          why: [
            'Resten van de vorige kleur blijven in de cilinder hangen tot nieuw materiaal ze meeneemt. Een beetje licht in donker valt niet op, een beetje donker in licht wel.',
          ],
          simpler: [
            'Denk aan een blender die je niet goed uitspoelt. Na rode bietensap blijft er een kleurrand zitten, en die zie je in een lichte smoothie. In een donkere smoothie merk je niets, dus je maakt eerst licht en dan donker.',
          ],
          ask: ['r3'],
        },
        {
          id: 'dryer',
          title: 'Een droger die leegloopt',
          example: {
            kind: 'worked',
            text: 'Een spuitgieter maakt een beugel van PA6 met 30% glasvezel: nylon versterkt met korte glasvezels. De droger houdt 50 kg en de pers verbruikt 12 kg per uur. De droogtijd is 4 uur, dus de droger moet minstens 4 × 12 = 48 kg bevatten om continu droog materiaal te leveren: net genoeg.\n\nDe nachtdienst laat hem leeg lopen en gooit er dan in één keer 20 kg verse, natte korrels bij. Die 20 kg is binnen 20 / 12 ≈ 1,7 uur op, dus niets daarvan heeft 4 uur gedroogd. De volgende ochtend vindt kwaliteit brosse beugels uit de nacht.',
          },
          pictures: [
            { id: 'eng.moulding.materials.dryer', alt: 'Het droogvoorbeeld in drie stappen: 4 keer 12 is 48 kilo, de nachtdienst laat hem leeg lopen, 20 kilo is in zo’n 1,7 uur op.' },
          ],
          ask: ['r0'],
        },
      ],
      said: 'Wat engineers zeggen: “Dat is splay. Check eerst het dauwpunt van de droger voordat je aan het proces zit.”',
      recall: [
        {
          q: 'Op een pers gaat de nylonorder nu op een matrijs met veel meer holtes, en de pers verbruikt veel meer korrels per uur. De droger houdt dezelfde instellingen en de droogtrechter blijft vol. Wat verwacht je?',
          options: ['Geen risico: de trechter blijft vol, dus een korrel droogt even lang als voorheen', 'Geen risico: de drooglucht is even heet en droog, dus het resultaat blijft hetzelfde', 'Risico: de korrels blijven langer liggen door de grotere voorraad en kunnen vergelen', 'Risico: de korrels zijn sneller door de droger en komen mogelijk nat bij de schroef'],
          answer: 'Risico: de korrels zijn sneller door de droger en komen mogelijk nat bij de schroef',
          why: 'De droogtijd volgt uit wat de droger bevat en wat de pers verbruikt. Trek je per uur meer uit dezelfde inhoud, dan zit elke korrel korter in de droge lucht.',
        },
        {
          q: 'Kunststof komt als korrels binnen. Water in de korrels tast de kunststof aan als die heet wordt, dus veel soorten gaan eerst in een droger. Welke soort kan meestal zonder?',
          options: ['Nylon (PA), dat van panty’s en tandwielen', 'Polypropeen (PP), dat van bakjes en doppen', 'Polycarbonaat (PC), dat van veiligheidsbrillen', 'PET, dat van drinkflessen'],
          answer: 'Polypropeen (PP), dat van bakjes en doppen',
          why: 'Het ligt aan de moleculen: die van PP stoten water af, die van nylon, PC en PET trekken het aan. Alleen als PP buiten nat is geworden, blaas je het even droog.',
        },
        {
          q: 'Maalgoed is fijngemalen afval en afkeur dat weer de pers in gaat. Waarom staan klanten er maar een beperkt percentage van toe?',
          options: ['Maalgoed is duurder dan nieuwe korrels', 'Maalgoed geeft het product een andere kleur', 'Elke ronde door de cilinder maakt de kunststof zwakker', 'Maalgoed klontert in de trechter en verstopt de toevoer'],
          answer: 'Elke ronde door de cilinder maakt de kunststof zwakker',
          why: 'Warmte en het wrijven in de schroef maken de lange moleculen korter, en dan daalt de sterkte.',
        },
        {
          q: 'Op één pers draai je na elkaar dezelfde kunststof in meerdere kleuren en spoel je tussendoor de cilinder schoon. Welke volgorde van kleuren kost het minste spoeltijd en afval?',
          options: ['Van licht naar donker', 'Van donker naar licht', 'Licht en donker afwisselen', 'De volgorde maakt niet uit'],
          answer: 'Van licht naar donker',
          why: 'Een beetje lichte rest verdwijnt in een donkere kleur; andersom moet je lang spoelen.',
        },
        {
          q: 'Een spuitgieter maalt afgekeurde producten fijn en gebruikt de korrels opnieuw. Dat kan omdat de kunststof een thermoplast is. Wat doet een thermoplast als je hem verwarmt?',
          options: ['Hij smelt niet, hoe heet je hem ook maakt', 'Hij wordt hard en smelt daarna niet meer', 'Hij smelt, en wordt na afkoelen weer vast', 'Hij geeft water af en wordt daardoor weer nieuw'],
          answer: 'Hij smelt, en wordt na afkoelen weer vast',
          why: 'De lange moleculen houden los aan elkaar vast. Warmte maakt ze beweeglijk, afkoelen zet ze weer vast, en dat kan keer op keer. Kunststof die voorgoed hard wordt, kun je niet opnieuw smelten.',
        },
        {
          q: 'Kunststof krimpt als hij afkoelt, en dan kan een product krom trekken. Je zoekt een soort voor een deksel dat vlak moet blijven. Bij welke soorten is het risico het grootst?',
          options: ['Bij soorten zonder kristallen, zoals ABS en PC', 'Bij soorten die kristallen vormen, zoals PP en nylon', 'Bij beide groepen is het risico even groot', 'Bij soorten met een donkere kleur, want die worden heter'],
          answer: 'Bij soorten die kristallen vormen, zoals PP en nylon',
          why: 'In zulke kunststoffen kruipen de moleculen in kristallen dicht op elkaar. Dat geeft extra krimp. Het gaat niet overal in het product even snel, en daardoor trekt het krom.',
        },
      ],
      practice: [
        {
          q: 'Een ontwerper zoekt voor vier producten een kunststof. Hij kan kiezen uit PP, ABS, PA (nylon) en PC. Welke past waarbij?',
          kind: 'match',
          pairs: [
            ['PP', 'Een krat: goedkoop, en hij moet tegen een stootje kunnen'],
            ['ABS', 'De buitenkant van een stofzuiger: stijf en mooi glad'],
            ['PA', 'Een deel naast de motor: sterk, en bestand tegen hitte'],
            ['PC', 'Een kap over een lamp: helder en bijna onbreekbaar'],
          ],
          why: 'PP is goedkoop en taai. ABS geeft een mooi oppervlak. PA, vaak met glasvezel erin, blijft sterk bij hitte. PC is doorzichtig en breekt bijna niet. Je kiest dus op wat het product moet kunnen, en neemt dan de goedkoopste die dat haalt.',
        },
        {
          q: 'Sommige kunststofkorrels nemen water op uit de lucht. Dat geeft slechte producten, dus die korrels gaan eerst in een droger. Voor welke soorten geldt dat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['PA (nylon, van tandwielen)', 'PP (van bakjes en doppen)', 'PC (van veiligheidsbrillen)', 'PBT (van stekkers)', 'PET (van drinkflessen)'],
          answers: ['PA (nylon, van tandwielen)', 'PC (van veiligheidsbrillen)', 'PBT (van stekkers)', 'PET (van drinkflessen)'],
          why: 'PA, PC, PBT en PET nemen water op uit de lucht. PP neemt nauwelijks water op, dus dat gaat meestal zonder drogen de cilinder in.',
        },
      ],
      situation: {
        scene: 'Je bent bij een spuitgieter met een afkeurprobleem op een nylon product. De afkeur is hoog op maandagochtend en na vakanties.\n\nHet team denkt dat het aan het opwarmen van de matrijs ligt.',
        ask: 'Wat vraag je over het materiaal?',
        model: 'Wat gebeurt er in het weekend met het materiaal: blijft het in de droger, in de trechter, of in een open zak? Nylon is hygroscopisch, dus korrels die twee dagen op de pers staan kunnen maandag nat zijn.\n\nKunnen we de drogerinstellingen en het dauwpuntlog checken, en de afkeur in de eerste uren naast het moment leggen waarop vers materiaal is bijgevuld?',
        rubric: [
          'Denkt aan vocht in hygroscopisch materiaal, niet alleen aan de matrijs',
          'Vraagt hoe het materiaal in het weekend wordt opgeslagen en gedroogd',
          'Stelt voor de drogerdata naast het afkeurpatroon te leggen',
        ],
      },
      sayIt: 'Leg een planner in 60 seconden uit waarom drogen, maalgoed en kleurvolgorde invloed hebben op kwaliteit en verloren tijd.',
      terms: [
        { term: 'Hygroscopisch', def: 'Neemt vocht op uit de lucht; moet vóór verwerking gedroogd worden (PA, PC, PET, PBT).' },
        { term: 'Dauwpunt', def: 'De temperatuur waarbij vocht in lucht zou condenseren; een laag dauwpunt (rond −40 °C) betekent heel droge drogerlucht.' },
        { term: 'Splay', def: 'Zilverstrepen op het oppervlak, vaak door vocht in de korrels.' },
        { term: 'Maalgoed', def: 'Vermalen aanspuitingen en afkeur die met vers materiaal worden gemengd.' },
        { term: 'Masterbatch', def: 'Geconcentreerde kleurkorrels die er voor een paar procent bij gaan.' },
        { term: 'Semi-kristallijn', def: 'Kunststoffen zoals PP en PA die bij afkoelen kleine kristallen vormen, dus meer krimpen en makkelijker kromtrekken.' },
      ],
    },
    {
      id: 'eng.moulding.polymers',
      gist: 'Amorfe kunststoffen krimpen weinig en gelijkmatig; semi-kristallijne krimpen meer, afhankelijk van de matrijstemperatuur, dus een materiaalwissel vraagt een proef.',
      film: 'eng.moulding.polymers',
      figure: 'eng.moulding.dryer',
      title: 'Amorfe en semi-kristallijne kunststoffen',
      pre: [
        {
          q: 'Een matrijs is gebouwd voor ABS, dat zo’n 0,5% krimpt. Iemand draait er PP in, dat zo’n 1,5% krimpt. Wat gebeurt er met de maat?',
          options: ['De producten worden zo’n 1% te klein', 'De producten worden iets te groot', 'De maat verandert door de wissel niet', 'De producten vullen de holte niet'],
          answer: 'De producten worden zo’n 1% te klein',
          why: 'De holte is voor ABS 0,5% groter gefreesd; PP krimpt zo’n 1% meer, dus de producten worden zo’n 1% kleiner.',
        },
      ],
      parts: [
        {
          id: 'amorph',
          title: 'Amorf: geleidelijk zacht',
          teach: [
            'Elke kunststof hoort bij een van twee families, en de familie vertelt de insteller hoe hij zich gedraagt. In een amorf materiaal, zoals ABS, PC of acrylaat (PMMA), blijven de lange moleculen willekeurig in elkaar verstrengeld.\n\nHet heeft geen scherp smeltpunt. Boven de glasovergangstemperatuur wordt het geleidelijk zachter, van hard via rubberachtig naar vloeibaar, zoals warme toffee. Voor PC ligt die rond 145 °C; daarom houdt PC zijn vorm in kokend water en wordt ABS al veel eerder zacht.',
          ],
          why: [
            'De ketens zitten kriskras door elkaar zonder vaste plek. Er is dus geen moment waarop alles tegelijk losraakt; ze komen geleidelijk los naarmate het warmer wordt.',
          ],
          simpler: [
            'Denk aan stroop die je uit de koelkast haalt. Het wordt niet in één keer vloeibaar, maar langzaam dunner naarmate het warmer wordt. Zo wordt een amorfe kunststof geleidelijk zachter, zonder een scherp punt waarop het smelt.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'crystal',
          title: 'Semi-kristallijn: scherp smeltpunt',
          teach: [
            'Een semi-kristallijne kunststof, zoals PP, PA of POM, vormt bij afkoelen piepkleine geordende kristallen. Hij heeft een scherp smeltpunt (melting point), voor PA6 zo’n 220 °C, en stolt snel zodra hij daaronder zakt. Daarom moet hij snel ingespoten worden, met een aanspuitpunt dat niet te vroeg bevriest.\n\nHet deel van de kunststof dat kristalliseert, heet de kristalliniteit. Die bepaalt stijfheid, chemische bestendigheid en krimp, en hangt af van hoe langzaam het product afkoelt: een warmere matrijs geeft meer kristallen.',
          ],
          why: [
            'Kristallen smelten allemaal rond dezelfde temperatuur, dus er is een scherp smeltpunt. Onder die temperatuur vormen ze zich snel, en dat verstopt een te koud aanspuitpunt.',
          ],
          simpler: [
            'Denk aan spekvet in een koude pan. Het blijft vloeibaar zolang het heet is, maar zodra de pan afkoelt, zet het snel op. Zo stolt een semi-kristallijne kunststof ook snel, zodra het onder het smeltpunt komt.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'aftershrink',
          title: 'Nakrimp en spanningsscheuren',
          teach: [
            'Zo hangt de matrijstemperatuur samen met de maat. Een semi-kristallijn product uit een te koude matrijs heeft te weinig kristallen, en die vormen zich dagen tot weken later op kamertemperatuur alsnog. Door die nakrimp passen producten bij de pers wel en bij de klant niet.\n\nAmorfe kunststoffen krimpen minder en gelijkmatiger, dus halen ze makkelijker nauwe toleranties en kunnen ze helder zijn. Hun zwakke plek is spanningsscheuren: ingevroren spanning plus een chemische stof, zoals een schoonmaakmiddel, geeft fijne scheurtjes.',
          ],
          why: [
            'In een koude matrijs krijgen de ketens geen tijd om te ordenen. Op kamertemperatuur gaan ze dat langzaam alsnog doen, en omdat ze dan dichter pakken, krimpt het product verder.',
          ],
          simpler: [
            'Denk aan een pot honing die weken in de kast staat. Er vormen zich langzaam kristallen, ook als je er niet naar kijkt. Zo vormen zich in een product uit een koude matrijs nog kristallen, en dan krimpt het product verder.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'cavity',
          title: 'Holte groter dan het product',
          teach: [
            'De krimp bepaalt de matrijs. De matrijzenmaker freest de holte groter dan het product, met de geplande krimp: holtemaat is ongeveer productmaat × (1 + krimp). Een matrijs is dus gemaakt voor één kunststof, of een familie vergelijkbare typen.\n\nPP draaien in een matrijs voor ABS geeft producten die zo’n 1% kleiner zijn: op een product van 100 mm een millimeter. Daarom vraagt een materiaalwissel een proef en metingen, nooit alleen een nieuwe zak in de trechter.',
          ],
          why: [
            'De kunststof krimpt in de matrijs tijdens het afkoelen. De holte moet dus groter zijn dan het product, precies zoveel als de krimp.',
          ],
          simpler: [
            'Denk aan een kleermaker die een pak ruimer snijdt omdat de stof krimpt bij het wassen. De kleermaker snijdt voor de stof die gebruikt wordt. Zo is een matrijs gemaakt voor de krimp van één kunststof.',
          ],
          ask: ['r0'],
        },
        {
          id: 'absmould',
          title: 'PP-holte met ABS',
          example: {
            kind: 'worked',
            text: 'Een PP-product moet 100,0 mm lang zijn, en PP krimpt zo’n 1,5%. De matrijzenmaker freest de holte op 100,0 × 1,015 = 101,5 mm, en het PP-product komt eruit op 100,0 mm.\n\nNu wil de klant hetzelfde product in ABS, dat zo’n 0,5% krimpt. Uit dezelfde holte van 101,5 mm komt het op ongeveer 101,5 × (1 − 0,005) ≈ 101,0 mm: een millimeter te lang. Met een tolerantie van ±0,2 mm moet de holte aangepast worden of komt er een nieuwe matrijs.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Het is semi-kristallijn. Geef hem een warme matrijs, anders krimpt hij in de doos verder.”',
      recall: [
        {
          q: 'Een product moet 50 mm lang zijn en de kunststof krimpt 2%. Wat klopt voor de holte van de matrijs?',
          options: ['Even lang als het product zelf', 'Langer dan 50 mm: het product krimpt erna', 'Korter dan 50 mm, want het product krimpt', 'De lengte maakt voor de maat niet uit'],
          answer: 'Langer dan 50 mm: het product krimpt erna',
          why: 'De kunststof wordt kleiner tijdens het afkoelen. De holte moet daarom langer zijn dan het product: zo komt het product na het krimpen op maat.',
        },
        {
          q: 'In sommige kunststoffen gaan de moleculen bij het afkoelen netjes in rijen liggen. Bij andere, de amorfe, blijven ze in de war, zoals in glas. Vaak kun je er dan doorheen kijken. Welke is amorf?',
          options: ['PP, een kunststof voor wasknijpers en doppen', 'PA6 (nylon), een kunststof voor tandwielen', 'PC, een kunststof voor vizieren en brillen', 'POM, een kunststof voor ritsen'],
          answer: 'PC, een kunststof voor vizieren en brillen',
          why: 'In rijen moleculen wordt licht verstrooid, dus PP, nylon en POM zijn van zichzelf melkachtig. PC heeft die rijen niet en is helder. Amorfe kunststof krimpt ook minder, dus de maat is makkelijker te halen.',
        },
        {
          q: 'Een kunststof deksel heeft de juiste maat als het uit de vorm komt. Drie dagen later is het iets te klein. Dat heet nakrimp. Hoe komt het?',
          hint: 'Kijk naar het woorddeel ‘na’: na welk moment in de spuitgietcyclus zou dat zijn?',
          options: ['De pers heeft tijdens het maken te kort nagedrukt', 'In de kunststof vormen zich nog steeds kristallen', 'Het staal van de vorm is na het maken gekrompen', 'De korrels kunststof waren vooraf niet goed droog'],
          answer: 'In de kunststof vormen zich nog steeds kristallen',
          why: 'Koelt de kunststof snel af in een koude vorm, dan krijgen de moleculen geen tijd om zich te ordenen. Dat doen ze daarna alsnog, dagenlang. Ze gaan dichter op elkaar zitten en het product wordt kleiner.',
        },
        {
          q: 'Je spuit gesmolten nylon in een vorm. Nylon wordt net onder zijn smeltpunt in één keer hard; ABS wordt langzaam stroperiger. Wat betekent dat voor hoe je nylon spuit?',
          options: ['Langzaam, zodat het nylon niet langs de rand naar buiten loopt', 'Langzaam, zodat er meer tijd is om kristallen te vormen', 'Even snel als ABS, maar met een koudere vorm', 'Snel, zodat de vorm vol is voordat het nylon hard wordt'],
          answer: 'Snel, zodat de vorm vol is voordat het nylon hard wordt',
          why: 'Nylon is net boven zijn smeltpunt vloeibaar en net eronder al vast. Vul je te langzaam, dan stolt het onderweg en blijft de vorm half leeg. ABS wordt geleidelijk dikker en geeft je meer tijd. Een koudere vorm maakt het bij nylon juist erger.',
        },
        {
          q: 'Nylon vormt kristallen terwijl het in de vorm afkoelt. Die maken het product sterker, maar ook kleiner. De insteller zet de vorm 20 graden warmer. Wat gebeurt er met de kristallen?',
          options: ['Ze smelten weer weg terwijl het product hard wordt', 'Het worden er evenveel, want het blijft dezelfde kunststof', 'Het worden er meer, want het nylon koelt trager af', 'Het worden er minder, want een warme vorm houdt ze tegen'],
          answer: 'Het worden er meer, want het nylon koelt trager af',
          why: 'Moleculen hebben tijd nodig om zich te ordenen. In een warmere vorm blijft het nylon langer beweeglijk en vormen zich dus meer kristallen. In een koude vorm stolt het voordat ze klaar zijn.',
        },
        {
          q: 'Een inkoper wil in een bestaande matrijs een goedkopere kunststof draaien: semi-kristallijn in plaats van amorf. Volgens hem is het alleen een andere zak in de trechter. Wat antwoord je?',
          options: ['Eerst een proef draaien: andere krimp betekent een andere maat', 'Prima: de matrijs legt de maat vast, dus de kunststof maakt niets uit', 'Prima, als de matrijs warmer wordt gezet', 'De kleur van de kunststof moet eerst worden gecontroleerd'],
          answer: 'Eerst een proef draaien: andere krimp betekent een andere maat',
          why: 'De holte is gemaakt voor de krimp van één kunststof. Een andere kunststof krimpt anders, dus het product krijgt een andere maat en heeft een proef met metingen nodig.',
        },
      ],
      practice: [
        {
          q: 'Je vergelijkt twee kunststoffen, PC en PA6, en een warme met een koude matrijs. Wat hoort bij wat?',
          kind: 'match',
          pairs: [
            ['PC', 'Amorf: wordt geleidelijk zacht'],
            ['PA6', 'Semi-kristallijn: scherp smeltpunt'],
            ['Warme matrijs', 'Meer kristallen in het product'],
            ['Koude matrijs', 'Nakrimp dagen later'],
          ],
          why: 'PC heeft geen kristallen (amorf) en heeft dus geen scherp smeltpunt. PA6 heeft ze wel. In een warme matrijs krijgen die kristallen tijd om te groeien. In een koude matrijs groeien ze later alsnog, en dan krimpt het product na.',
        },
        {
          q: 'Een nylon product uit een te koude matrijs wordt na een paar dagen door de klant afgekeurd. Zet in de goede volgorde wat er gebeurde.',
          kind: 'order',
          items: ['Bij het afkoelen ontstaan te weinig kristallen', 'Aan de pers heeft het product nog de goede maat', 'Later vormen de ontbrekende kristallen zich toch', 'Daardoor krimpt het en past het niet meer'],
          why: 'In koud staal ontstaan te weinig kristallen. Het product meet eerst nog goed, maar de kristallen komen later alsnog, en die nakrimp verandert de maat.',
        },
      ],
      situation: {
        scene: 'Je zit in een kostenreductie-workshop bij een maker van huishoudapparaten. Inkoop stelt voor een behuizing van PC naar PP om te zetten.\n\n“PP is de helft van de kiloprijs, en de matrijs kan blijven.”',
        ask: 'Wat vraag je de engineers?',
        model: 'Kan de matrijs echt blijven? PC krimpt zo’n halve procent en PP één tot twee procent, dus producten uit dezelfde holte worden kleiner, en PP trekt misschien meer krom.\n\nEn doet PP het werk: stijfheid, hittebestendigheid en uitstraling? Voordat we de besparing tellen, willen we een proef met gemeten maten, en de kosten van een matrijsaanpassing in de business case.',
        rubric: [
          'Benoemt het krimpverschil en wat dat voor de matrijs betekent',
          'Checkt de functie, niet alleen de kiloprijs',
          'Vraagt om een proef en neemt matrijsaanpassingen mee in de business case',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit waarom je niet zomaar de ene kunststof voor de andere in dezelfde matrijs kunt zetten.',
      terms: [
        { term: 'Amorf', def: 'Een kunststof waarvan de moleculen willekeurig verstrengeld blijven, zoals ABS en PC: lage, gelijkmatige krimp, kan helder zijn.' },
        { term: 'Glasovergangstemperatuur', def: 'De temperatuur waarboven een amorfe kunststof van hard naar rubberachtig gaat; voor PC zo’n 145 °C.' },
        { term: 'Kristalliniteit', def: 'Het deel van een semi-kristallijne kunststof dat kristallen heeft gevormd; een warmere matrijs geeft meer.' },
        { term: 'Nakrimp', def: 'Krimp die dagen tot weken na het spuitgieten doorgaat, vooral bij semi-kristallijne kunststoffen.' },
        { term: 'Spanningsscheuren', def: 'Fijne scheurtjes door ingevroren spanning in combinatie met een chemische stof; een zwakke plek van amorfe kunststoffen.' },
      ],
    },
    {
      id: 'eng.moulding.drying',
      gist: 'Te veel restvocht (typisch PC maximaal 0,02%) maakt PC, PET en PBT bros zonder dat je het ziet; meet het vocht en log het dauwpunt.',
      figure: 'eng.moulding.dryer',
      title: 'Drogen tot in detail',
      pre: [
        {
          lintOk: 'Diluting wet granules with regrind is a real shop-floor shortcut.', q: 'Een vochtmeting geeft 0,04% in PC-korrels. De grens van de leverancier voor spuitgieten is 0,02%. Wat doe je?',
          options: ['Toch spuiten, de korrels zijn bijna droog', 'Maalgoed bijmengen om te verdunnen', 'De cilinder heter zetten tegen het water', 'Verder drogen en de droger onderzoeken'],
          answer: 'Verder drogen en de droger onderzoeken',
          why: 'Boven de grens beschadigt water het PC in de smelt; dat los je op in de droger, niet in het proces.',
        },
      ],
      parts: [
        {
          id: 'limit',
          title: 'Een grens voor restvocht',
          teach: [
            'Elke kunststof heeft een grens voor restvocht: het meeste water dat de korrels nog mogen bevatten als ze de cilinder in gaan. Typische leverancierscijfers: PC maximaal 0,02%, PET maximaal 0,005% (50 ppm), PA afhankelijk van het type van zo’n 0,03 tot 0,15%.\n\nDat zijn piepkleine hoeveelheden: 0,02% van een kilo is 0,2 gram water. Je ziet of voelt het niet, dus je moet het meten.',
          ],
          why: [
            'Water doet al schade in zeer kleine hoeveelheden. Wat je niet kunt zien of voelen, kun je alleen met een meting vinden.',
          ],
          simpler: [
            'Denk aan een druppel inkt in een zwembad. Je ziet er niets van, maar het is wel aanwezig. Zo is een klein beetje water in korrels niet te zien of te voelen, dus je moet het meten.',
          ],
          pictures: [
            { id: 'eng.moulding.drying.limits', alt: 'Tabel van de grenzen voor restvocht: PC maximaal 0,02%, PET maximaal 0,005%, PA van zo’n 0,03 tot 0,15%.' },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'damage',
          title: 'Water knipt ketens door',
          model: { id: 'eng.moulding.drying.damage', after: 0 },
          teach: [
            'Water doet in elke kunststof andere schade. In PC, PET en PBT geeft het hydrolyse in de hete smelt: het water knipt de lange moleculen door. Producten zien er perfect uit maar zijn bros, en geen instelling lost dat achteraf op.\n\nIn PA maakt wat te veel vocht vooral de smelt dunner, met splay en spreiding; ver boven de grens knipt het ook moleculen. Ook overdrogen is een risico: PA dat te lang of te heet droogt, vergeelt door oxidatie. Daarom draaien PA-drogers op zo’n 80 °C, niet op 120.',
          ],
          why: [
            'In de hete smelt knipt water de ketens van PC, PET en PBT door, en kortere ketens houden minder kracht vast. PA verkleurt juist door te lang of te heet drogen, doordat het oxideert.',
          ],
          simpler: [
            'Denk aan een touw waarvan de vezels doorgeknipt zijn. Het ziet er nog normaal uit, maar het houdt geen gewicht meer. Zo knipt water de ketens door en wordt een product bros zonder dat je het ziet.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'measure',
          title: 'Vocht meten en de droger controleren',
          teach: [
            'Meten: een vochtmeter weegt een monster, verwarmt het en weegt opnieuw; het gewichtsverlies is het vocht. Snel, en goed genoeg voor PA en PC. Voor grenzen zo laag als die van PET gebruikt het lab Karl Fischer-titratie, een chemische methode die alleen op water reageert.\n\nDe droger zelf check je op vier punten: luchttemperatuur bij de inlaat van de droogtrechter, dauwpunt, luchtdebiet, en droogtijd: hoe lang elke korrel in de droogtrechter zit.',
          ],
          why: [
            'Verwarm je een monster, dan verdampt het water en daalt het gewicht. Dat verschil is het vocht, en bij hele lage grenzen is een chemische methode nodig die alleen op water reageert.',
          ],
          simpler: [
            'Denk aan een natte spons die je weegt, laat drogen en opnieuw weegt. Het gewicht dat eraf is, was water. Zo meet een vochtmeter het water in een monster van de korrels.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'faults',
          title: 'Waarom een droger faalt',
          teach: [
            'Veelvoorkomende fouten: het droogmiddel in de droger is verzadigd en het dauwpunt kruipt omhoog; een verstopt filter verlaagt het luchtdebiet; de trechter draait half leeg, zodat korrels te kort drogen; of gedroogde korrels nemen in een lange transportleiding weer vocht op.\n\nDaarom logt een procesengineer dauwpunt en vochtmetingen, en is een meting boven de grens een stop, geen afweging.',
          ],
          why: [
            'Een droger werkt alleen met heel droge lucht die lang genoeg langs de korrels stroomt. Valt een van die drie weg, dan blijven de korrels vochtig terwijl de droger gewoon draait.',
          ],
          simpler: [
            'Denk aan een ontvochtiger in een kelder. Is het bakje vol of het filter dicht, dan blijft de lucht vochtig terwijl het apparaat gewoon aan staat. Zo kan een droger aan staan en toch niet drogen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'sample',
          title: 'Een PC-lens met een monster',
          example: {
            kind: 'faded',
            text: 'Een spuitgieter maakt een PC-lens, met een grens van 0,02% restvocht. De insteller neemt een monster van 20,000 g bij de uitloop van de trechter en zet het in de vochtmeter. Na het verwarmen weegt het 19,994 g.\n\nHet verlies is 20,000 − 19,994 = 0,006 g, en 0,006 / 20 = 0,03% van het monster.',
            ask: 'Mag de lens draaien, en waar kijk je eerst?',
            reveal: 'Nee: 0,03% ligt boven de grens van 0,02%. Check eerst de droger: dauwpunt, inlaattemperatuur, luchtdebiet, en of de trechter vol genoeg is om elke korrel zijn 2 tot 4 uur te geven.',
          },
          pictures: [
            { id: 'eng.moulding.drying.sample', alt: 'Het vochtvoorbeeld in drie stappen: 0,006 g verlies, 0,03%, boven de grens van 0,02%.' },
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Het dauwpunt is naar min vijftien gekropen. Eerst het droogmiddel regenereren, dan pas PC draaien.”',
      recall: [
        {
          q: 'Kunststof korrels mogen maar heel weinig water bevatten als ze de pers in gaan. Waarom meet je dat, en kijk je niet gewoon of ze droog zijn?',
          options: ['Droge en natte korrels zien er verschillend uit', 'Water zit zichtbaar aan de buitenkant van de korrel', 'Je vertrouwt op het vocht dat de leverancier opgeeft', 'De hoeveelheid water is te klein om te zien of te voelen'],
          answer: 'De hoeveelheid water is te klein om te zien of te voelen',
          why: 'Een grens als 0,02% is maar twintig gram water per honderd kilo. Dat zie of voel je niet, dus alleen een meting laat zien of de korrels droog genoeg zijn.',
        },
        {
          q: 'PET-korrels mogen bijna geen water bevatten: minder dan een theelepel per honderd kilo. Een gewone vochtmeter verwarmt de korrels en kijkt hoeveel lichter ze worden. Waarom stuur je voor PET een monster naar het lab?',
          options: ['Het lab droogt de korrels ook meteen', 'Het lab ziet aan de kleur hoe nat ze zijn', 'Het lab meet het water zelf, ook heel weinig', 'Het lab weegt een veel grotere zak korrels'],
          answer: 'Het lab meet het water zelf, ook heel weinig',
          why: 'Bij verwarmen verdampen ook andere stoffen, dus lichter worden is niet precies genoeg. Het lab gebruikt een vloeistof die met water reageert: de Karl Fischer-meting. Zo kun je ook een paar duizendste procent water betrouwbaar meten.',
        },
        {
          q: 'De kunststof PC is te nat de hete cilinder in gegaan. Het water heeft de kunststof daar aangetast. Waarom kun je de producten daarna met geen enkele instelling meer redden?',
          hint: 'Waar haalt kunststof zijn sterkte vandaan, en wat zou heet water daarmee kunnen doen?',
          options: ['De kleur is door het water blijvend veranderd', 'De lange moleculen zijn gebroken, dus het blijft bros', 'De matrijs is door het hete water beschadigd', 'Het water tast het oppervlak aan en niet de kern'],
          answer: 'De lange moleculen zijn gebroken, dus het blijft bros',
          why: 'De sterkte van PC komt van zijn lange moleculen. Heet water breekt die in stukken, en afkoelen of harder drukken maakt ze niet meer heel. Dat heet hydrolyse. De oplossing ligt dus vóór de pers: goed drogen.',
        },
        {
          q: 'Nylonkorrels moeten uren drogen op zo’n 80 °C. Een operator heeft haast en wil de droger op 110 °C zetten. Wat kan er dan misgaan?',
          options: ['De korrels nemen water op uit de hete lucht', 'Het nylon wordt geel en gaat achteruit', 'Het water in de korrels kan er niet meer uit', 'De korrels worden zo droog dat ze niet meer smelten'],
          answer: 'Het nylon wordt geel en gaat achteruit',
          why: 'Hete lucht laat zuurstof met het nylon reageren, en dat kleurt het geel. Te lang drogen doet hetzelfde. De leverancier geeft daarom een temperatuur en een tijd op: houd je daaraan, ook bij haast. Geel nylon is de kleur van haast.',
        },
        {
          q: 'Een droger maakt lucht droog en blaast die door kunststofkorrels. Je meet dat die lucht de laatste dagen steeds vochtiger wordt. Wat is een waarschijnlijke oorzaak?',
          options: ['De stof die het water uit de lucht haalt, is vol', 'De schroef in de pers draait te snel rond', 'De droger staat te dicht bij de hete spuitgietpers', 'De korrels in de trechter zijn te donker'],
          answer: 'De stof die het water uit de lucht haalt, is vol',
          why: 'Droogmiddel neemt water op als een spons. Is het vol, dan blijft het water in de lucht en drogen de korrels slecht. Je leest dat af aan het dauwpunt: hoe hoger dat getal, hoe vochtiger de lucht.',
        },
        {
          q: 'Een uur geleden zijn er lenzen gespoten. Nu blijkt uit een meting dat de korrels van die partij te nat waren. Wat doe je met de lenzen?',
          options: ['Houd ze achter en test ze: ze kunnen bros zijn', 'Lever ze af: ze zien er goed uit en de volgende partij is droog', 'Verwarm ze om het water er weer uit te halen', 'Maal ze en gebruik ze in de volgende partij'],
          answer: 'Houd ze achter en test ze: ze kunnen bros zijn',
          why: 'Water knipt de ketens door zonder dat je het ziet, dus producten van natte korrels kunnen er perfect uitzien en toch bros zijn. Tot ze getest zijn, blijven ze vast.',
        },
      ],
      practice: [
        {
          q: 'De korrels uit de droger van een spuitgietpers blijken te nat. Van natte korrels worden producten bros. Zet de stappen die je dan neemt in de goede volgorde.',
          kind: 'order',
          items: ['Stop met spuiten uit deze partij', 'Noteer bij de stilgezette pers hoe nat de korrels en de drooglucht zijn', 'Loop met die waarden de droger na', 'Verhelp wat je daarbij vond en meet opnieuw'],
          why: 'Zolang je doorspuit, komen er brosse producten bij, dus stoppen gaat voor. De metingen heb je nodig om te weten waar je in de droger moet zoeken. Opnieuw meten heeft pas zin als er iets is verholpen.',
        },
        {
          q: 'Een droger blaast hete, droge lucht door kunststofkorrels in een trechter. Wat gebeurt er bij elk van deze storingen?',
          kind: 'match',
          pairs: [
            ['De stof die de lucht droogt, is vol water', 'De lucht komt vochtig bij de korrels'],
            ['Het luchtfilter is verstopt', 'Er stroomt te weinig lucht langs de korrels'],
            ['De trechter is half leeg', 'Elke korrel ligt korter in de droge lucht'],
            ['De leiding naar de pers is lang', 'Droge korrels nemen onderweg weer vocht op'],
          ],
          why: 'Drogen lukt alleen met droge lucht, genoeg lucht en genoeg tijd. Een volle droogstof bederft het eerste, een verstopt filter het tweede en een halflege trechter het derde. Een lange leiding maakt goed werk daarna weer ongedaan.',
        },
      ],
      situation: {
        scene: 'Je bent bij een spuitgieter nadat een klant brosse PC-kappen heeft teruggestuurd. De producten zagen er perfect uit.\n\nDe productiemanager zegt: “De droger stond aan, op 120 °C, dus het materiaal was droog.”',
        ask: 'Wat vraag je?',
        model: 'Een droger op 120 °C bewijst nog geen droog materiaal. Wat was het dauwpunt die nacht, was de trechter vol genoeg om elke korrel zijn droogtijd te geven, en hebben we een vochtmeting van die batch?\n\nBrosse producten die er goed uitzien wijzen op hydrolyse, en dat lost geen instelling op. Laten we een vochtmeting onder de grens van 0,02% een vrijgavevoorwaarde maken voor PC.',
        rubric: [
          'Maakt onderscheid tussen drogerinstelling en gemeten vocht',
          'Checkt dauwpunt, trechtervulling en droogtijd',
          'Stelt een vochtmeting voor als vrijgavevoorwaarde',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom “de droger stond aan” niet bewijst dat het materiaal droog was.',
      terms: [
        { term: 'Restvocht', def: 'Het water dat nog in de korrels zit als ze de cilinder in gaan; elke kunststof heeft een grens, zoals 0,02% voor PC.' },
        { term: 'Hydrolyse', def: 'Water dat in de hete smelt de lange moleculen doorknipt, bij PC, PET en PBT; de producten worden bros.' },
        { term: 'Overdrogen', def: 'Te lang of te heet drogen, waardoor PA kan vergelen door oxidatie.' },
        { term: 'Vochtmeter', def: 'Een instrument dat een monster weegt voor en na verwarmen; het gewichtsverlies is het vocht.' },
        { term: 'Karl Fischer-titratie', def: 'Een chemische labtest die alleen water meet; voor heel lage grenzen zoals bij PET.' },
        { term: 'Droogmiddel', def: 'Het middel in een droger dat water uit de lucht haalt; het moet geregenereerd worden.' },
      ],
    },
    {
      id: 'eng.moulding.fillers',
      gist: 'Glasvezel maakt kunststof stijver maar slijt de apparatuur en geeft kromtrekken door vezeloriëntatie; vergelijk materialen op prijs per stuk, niet per kilo.',
      film: 'eng.moulding.fillers',
      figure: 'eng.moulding.dryer',
      title: 'Glasvezel, vulstoffen en recyclaat',
      pre: [
        {
          q: 'Een fabriek maakt een lang onderdeel van gewoon nylon. Ze stapt over op nylon met 30% korte glasvezels erin. Die vezels gaan in de lengte liggen. Hoe krimpt het onderdeel nu?',
          options: ['Minder dan eerst, en in de lengte het minst', 'Meer dan eerst, en in beide richtingen even veel', 'Net zoveel als eerst, want het blijft nylon', 'Minder dan eerst, en in de breedte van het onderdeel het minst'],
          answer: 'Minder dan eerst, en in de lengte het minst',
          why: 'Glas krimpt bijna niet en houdt het nylon tegen in de richting waarin de vezels liggen. Dwars op de vezels kan het nylon wel krimpen. Dat verschil kan het onderdeel krom trekken.',
        },
      ],
      parts: [
        {
          id: 'glass',
          title: 'Glasvezel: stijf maar schurend',
          teach: [
            'Vulstoffen (fillers) veranderen de eigenschappen van een kunststof. Korte glasvezels, vaak 15 tot 50% van het gewicht (GF30 is 30%), maken PA, PP of PBT veel stijver en sterker, zodat ze metalen beugels kunnen vervangen. Talk en andere minerale vulstoffen maken PP goedkoop stijver en maatvaster.\n\nDe prijs is abrasie: glasvezel slijpt schroeven, cilinders en matrijzen als schuurpapier. Spuitgieters draaien deze typen op geharde cilinders en plannen vaker matrijsonderhoud.',
          ],
          why: [
            'Vezels in de kunststof dragen de belasting mee, dus het product wordt stijver en sterker. Harde glasvezels schuren ook langs schroef, cilinder en matrijs, en dat geeft slijtage.',
          ],
          simpler: [
            'Denk aan leem met stro erdoor. De halmen maken de muur stijver, maar een mes wordt er sneller bot van. Zo maakt glasvezel een kunststof stijver, maar slijt het de schroef, de cilinder en de matrijs.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'orient',
          title: 'Vezels richten zich naar de stroming',
          teach: [
            'Vezels richten zich naar de stroming. Die vezeloriëntatie laat een glasgevuld product in de vloeirichting veel minder krimpen dan dwars erop: voor een PA6-type met glasvezel zo’n 0,3% in de lengte en 0,7% dwars. Deze anisotrope krimp, verschillend per richting, is de hoofdoorzaak van kromtrekken bij glasgevulde producten.\n\nDe plek van het aanspuitpunt bepaalt dus hoe het product kromtrekt. Een vulsimulatie (fill simulation), een computermodel van hoe de kunststof de matrijs vult, laat de vezeloriëntatie zien voordat het staal gefreesd wordt.',
          ],
          why: [
            'De stroming legt de korte vezels in de vloeirichting. Dwars erop houden ze het materiaal niet vast, dus daar krimpt het meer en trekt het product krom.',
          ],
          simpler: [
            'Denk aan een plank. Langs de nerf blijft ze bijna even lang, dwars erop werkt ze veel meer. Een glasgevuld product krimpt zo ook anders in de vloeirichting dan dwars erop, en dat trekt het krom.',
          ],
          ask: ['r2', 'r0'],
        },
        {
          id: 'recyclate',
          title: 'Recyclaat: spreiding per batch',
          teach: [
            'Recyclaat is kunststof uit gebruikte producten (post-consumer) of uit productieafval (post-industrial), gereinigd en opnieuw tot korrels gemaakt. Klanten vragen er steeds vaker een aandeel van.\n\nDe uitdaging is spreiding. De smeltindex (MFI), een standaardtest voor hoe makkelijk de smelt vloeit, kan per batch verschillen, net als kleur, geur en vervuiling. Een proces dat op nieuw materiaal is ingesteld, kan buiten zijn venster raken. Specificeer de MFI-spreiding per batch, niet alleen het gemiddelde.',
          ],
          why: [
            'Elke batch recyclaat komt uit andere bronnen en heeft een andere smeltindex. Een proces dat op één waarde is ingesteld, raakt daardoor buiten zijn venster.',
          ],
          simpler: [
            'Denk aan hergebruikte tegels van een sloop. De ene stapel verschilt in dikte en kleur van de andere. Daarom let je op het verschil per stapel, en niet op het gemiddelde, net als bij recyclaat.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'choice',
          title: 'Kies op prijs per stuk',
          teach: [
            'Materiaalkeuze is een kosten- en risicobeslissing. Vergelijk de prijs per stuk, niet per kilo: volume × dichtheid × prijs. Een type dat per kilo goedkoper is maar zwaarder, kan per stuk toch duurder zijn.\n\nEen expert weegt ook stijfheid bij temperatuur, kromtrekken, matrijsslijtage, leverzekerheid en recyclebaarheid; glasgevulde typen zijn lastiger te recyclen. Een geloofwaardige vraag: “Wat gebeurt er met product en proces als dit type drie maanden niet leverbaar is?”',
          ],
          why: [
            'Een zwaarder type heeft meer kilo’s nodig voor hetzelfde product. De prijs per stuk is daarom volume maal dichtheid maal prijs per kilo, en dat kan de volgorde omdraaien.',
          ],
          simpler: [
            'Denk aan pasta in de winkel. Een merk is per kilo goedkoper, maar je hebt er meer van nodig voor een maaltijd. Je rekent dus per maaltijd en niet per kilo, zoals je per stuk rekent.',
          ],
          ask: ['r1'],
        },
        {
          id: 'bracket',
          title: 'Een beugel in PA66 of PP',
          example: {
            kind: 'faded',
            text: 'Een beugel van 50 cm³ kan in PA66 GF30 of PP GF30. Neem aan: PA66 GF30 voor € 4,00 per kg met een dichtheid van zo’n 1,36 g/cm³, en PP GF30 voor € 2,20 per kg met zo’n 1,12 g/cm³ (gangbare dichtheden uit databladen; de prijzen zijn aannames).\n\nPA66 GF30: 50 × 1,36 = 68 g, × € 4,00 per kg ≈ € 0,272 per stuk.',
            ask: 'Wat kost de beugel in PP GF30, en wat moeten de engineers checken voordat ze overstappen?',
            reveal: 'PP GF30: 50 × 1,12 = 56 g, × € 2,20 per kg ≈ € 0,123 per stuk, minder dan de helft. Voor de overstap: stijfheid en kruip bij de gebruikstemperatuur, want PP wordt veel eerder zacht dan PA, plus kromtrekken, de holtemaat voor de andere krimp, en vrijgave door de klant.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Hij trekt krom omdat de vezels in de lengte liggen. Verplaats het aanspuitpunt, anders blijven we het met het proces bevechten.”',
      recall: [
        {
          q: 'Een kunststof deksel met korte glasvezels trekt krom. Onder de microscoop liggen de vezels bijna allemaal dezelfde kant op. Waardoor zijn ze zo gaan liggen?',
          options: ['Door het draaien van de schroef', 'Door het krimpen bij het afkoelen', 'Door hun eigen gewicht in de smelt', 'Door de stroming van de smelt'],
          answer: 'Door de stroming van de smelt',
          why: 'De smelt stroomt door de holte en sleept de korte vezels mee, zodat ze met de stroming meewijzen. De krimp komt pas daarna. Die is langs de vezels kleiner dan dwars erop, en daardoor trekt het deksel krom.',
        },
        {
          q: 'Twee kunststoffen zijn allebei geschikt voor jouw product. Kunststof A is per kilo het goedkoopst. Toch rekent de engineer eerst uit wat één product kost. Waarom?',
          options: ['Het gewicht van een product wisselt per batch', 'De leverancier kan de prijs per kilo later nog aanpassen', 'A kan zwaarder zijn, dan gaan er meer kilo’s in één product', 'Een product dat minder kost, is meestal ook sterker'],
          answer: 'A kan zwaarder zijn, dan gaan er meer kilo’s in één product',
          why: 'Je betaalt per kilo, maar je vult een vorm. Is A zwaarder bij dezelfde vorm, dan heb je meer kilo’s nodig en kan het product toch duurder uitvallen. Vergelijk daarom de prijs per stuk: volume keer dichtheid keer kiloprijs.',
        },
        {
          q: 'Een kunststof plaatje met glasvezels erin is vlak in de vorm, maar trekt krom als het afkoelt. Wat is bij kunststof met glasvezels meestal de hoofdoorzaak?',
          hint: 'Vraag je af wat er met de vezels gebeurt terwijl de kunststof de holte in stroomt.',
          options: ['Water in de korrels, dat bij het afkoelen naar buiten wil', 'De vorm werd te hard dichtgedrukt door de pers', 'Het plaatje krimpt langs de vezels minder dan dwars erop', 'Het plaatje heeft te lang in de vorm gezeten'],
          answer: 'Het plaatje krimpt langs de vezels minder dan dwars erop',
          why: 'De vezels gaan liggen in de richting waarin de kunststof stroomt en houden daar de krimp tegen. Dwars erop krimpt het plaatje wel. Dat verschil trekt het krom.',
        },
        {
          q: 'Je stelt eisen op voor gerecyclede kunststof. Er staat al een gemiddelde MFI (smeltindex: hoe makkelijk het vloeit) in. Wat vraag je daarnaast?',
          hint: 'Je pers draait op één instelling, zak na zak. Wat kan daar last van geven?',
          options: ['De kleur van de zakken met granulaat', 'Hoeveel de MFI per partij mag verschillen', 'Het logo van de leverancier naast de gemiddelde MFI', 'De korrelgrootte van het recyclaat'],
          answer: 'Hoeveel de MFI per partij mag verschillen',
          why: 'De variatie per batch, niet het gemiddelde, duwt een proces buiten zijn venster.',
        },
        {
          q: 'Een spuitgieter maakt beugels van gewone kunststof. De klant wil er glasvezel in, want dan worden ze stijver. Welk probleem krijgt de spuitgieter daardoor met zijn machines?',
          options: ['De cilinder koelt af, omdat glas de warmte tegenhoudt', 'De vezels smelten en plakken vast aan de matrijs', 'De matrijs wordt te krap, omdat glas sterk uitzet in de warmte', 'De harde vezels slijpen de schroef en de matrijs af'],
          answer: 'De harde vezels slijpen de schroef en de matrijs af',
          why: 'Glasvezels zijn hard en schuren als schuurpapier langs het staal. Daarom draaien deze typen op geharde cilinders en is er vaker matrijsonderhoud. Smelten doen de vezels niet: glas wordt pas zacht bij ruim 800 °C, en zo heet wordt kunststof niet verwerkt.',
        },
        {
          q: 'Je kiest met een engineer een type kunststof (een variant met eigen eigenschappen). Welke vraag gaat over het risico en niet alleen over de prijs?',
          options: ['Wat gebeurt er als dit type drie maanden niet leverbaar is?', 'Welke leverancier heeft deze maand de laagste prijs per kilo?', 'In welke kleuren en verpakkingen is dit type te krijgen?', 'Hoeveel kilo van dit type past er in één zak?'],
          answer: 'Wat gebeurt er als dit type drie maanden niet leverbaar is?',
          why: 'De prijs per kilo zegt niets over de levering. Een type dat plotseling niet te krijgen is, legt het proces stil, dus de risicovraag gaat over wat er dan gebeurt.',
        },
      ],
      practice: [
        {
          q: 'Een fabrikant maakt een kunststof product en laat er voortaan glasvezel doorheen mengen. Wat verandert er daardoor? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het product wordt stijver en sterker', 'Het product krimpt in de lengte en breedte even veel', 'De schroef en de matrijs slijten sneller', 'Het product is makkelijker te recyclen', 'Het product trekt krom, en hoe hangt af van waar de kunststof instroomt'],
          answers: ['Het product wordt stijver en sterker', 'De schroef en de matrijs slijten sneller', 'Het product trekt krom, en hoe hangt af van waar de kunststof instroomt'],
          why: 'De vezels dragen de kracht mee, maar schuren langs het staal. Ze gaan met de stroming mee liggen en remmen in die richting de krimp. Daardoor krimpt het product ongelijk en trekt het krom, afhankelijk van waar de kunststof binnenkomt.',
        },
        {
          q: 'Je leest een rapport over kromtrekken van een product met glasvezel. Wat betekenen de termen erin?',
          kind: 'match',
          pairs: [
            ['Vezeloriëntatie', 'Vezels liggen in de vloeirichting'],
            ['Anisotrope krimp', 'Krimp die per richting verschilt'],
            ['MFI', 'Hoe makkelijk de smelt vloeit'],
            ['Vulsimulatie', 'Computermodel van hoe de kunststof de matrijs vult'],
          ],
          why: 'De termen horen bij elkaar: vezels gaan met de stroming mee liggen, en daardoor krimpt het product in de ene richting meer dan in de andere (anisotroop). De simulatie voorspelt dat vooraf en gebruikt daarvoor hoe makkelijk de kunststof vloeit (MFI).',
        },
      ],
      situation: {
        scene: 'Je zit in een duurzaamheidsoverleg bij een toeleverancier van auto-interieurdelen. De klant wil vanaf volgend jaar 25% recyclaat in een PP-afdekdeel.\n\nDe plantmanager is bang voor afkeur.',
        ask: 'Wat stel je voor?',
        model: 'Laten we de recyclaatleverancier vragen naar de MFI-spreiding per batch en de vervuilingsgrenzen, en een proef draaien met 25% om te zien of ons procesvenster standhoudt.\n\nVariëren de batches, dan hebben we misschien een ingangscontrole of een strakkere specificatie nodig. En we nemen de extra testen en eventuele afkeur mee in het prijsgesprek met de klant, zodat het groene doel niet stilletjes onze marge opeet.',
        rubric: [
          'Vraagt naar batchspreiding (MFI) en vervuilingsgrenzen',
          'Stelt een proef voor tegen het huidige procesvenster',
          'Neemt de kosten van testen en afkeur mee in het gesprek met de klant',
        ],
      },
      sayIt: 'Leg een inkoopmanager in 60 seconden uit waarom een glasgevuld of gerecycled type niet gewoon een goedkopere of groenere versie van dezelfde kunststof is.',
      terms: [
        { term: 'Abrasie', def: 'Slijtage van schroef, cilinder en matrijs door harde vulstoffen zoals glasvezel.' },
        { term: 'Vezeloriëntatie', def: 'De richting waarin glasvezels zich leggen, vooral in de vloeirichting.' },
        { term: 'Anisotrope krimp', def: 'Krimp die per richting verschilt, zoals in en dwars op de vezels; de hoofdoorzaak van kromtrekken bij glasgevulde producten.' },
        { term: 'Recyclaat', def: 'Kunststof gemaakt uit gebruikte producten of productieafval, gereinigd en opnieuw tot korrels verwerkt.' },
        { term: 'Smeltindex', def: 'Een standaardtest voor hoe makkelijk een smelt vloeit (MFI); de spreiding per batch telt bij recyclaat.' },
      ],
    },
    {
      id: 'eng.moulding.defects',
      gist: 'Elke fout wijst naar een paar oorzaken, en kromtrekken zie je vaak pas uren later; vraag eerst welke holte, waar en sinds wanneer.',
      film: 'eng.moulding.defects',
      figure: 'eng.moulding.part',
      title: 'Fouten en hun oorzaken',
      pre: [
        {
          q: 'Een kunststof product heeft een klein deukje, precies boven een dikke rib (een verstevigingswandje) aan de binnenkant. Dat heet een inzakplek. Hoe ontstaat die?',
          options: ['Het dikke deel krimpt langer door dan de rest', 'Er loopt kunststof in een kier van de matrijs', 'De matrijs raakt bij de rib niet helemaal vol', 'Twee stromen kunststof komen bij de rib samen'],
          answer: 'Het dikke deel krimpt langer door dan de rest',
          why: 'Een dik deel blijft krimpen nadat de buitenkant al vast is, en trekt het oppervlak naar binnen. Kunststof in een kier geeft een dun randje (braam), een matrijs die niet vol raakt een onvolledig product (short shot), en twee stromen een haarlijn (bindnaad).',
        },
      ],
      parts: [
        {
          id: 'short',
          title: 'Short shot: niet vol',
          teach: [
            'Short shot, onvolledige vulling: het product is niet helemaal vol, meestal aan het eind van de vloeiweg, het punt het verst van het aanspuitpunt. Oorzaken: te weinig gedoseerd, te lage inspuitdruk of -snelheid, kunststof of matrijs te koud, of opgesloten lucht.\n\nLucht ontsnapt via de ontluchting: sleufjes op de deellijn, meestal 0,01 tot 0,05 mm diep, afhankelijk van de kunststof, te dun voor kunststof maar open voor lucht. Die slibben dicht, dus een matrijs die vorige maand vol liep, kan vandaag short shots geven.',
          ],
          why: [
            'Stolt de kunststof te vroeg of kan de lucht niet weg, dan stopt de vulling voor het eind van de holte. Dat is het punt het verst van het aanspuitpunt.',
          ],
          simpler: [
            'Denk aan het vullen van een vorm met pudding. Zit er lucht gevangen of wordt de pudding te vroeg dik, dan blijft het uiteinde leeg. Zo stopt een short shot waar de vloeiweg het verst loopt.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'flash',
          title: 'Braam: kunststof op de verkeerde plek',
          teach: [
            'Braam is het omgekeerde: kunststof komt waar hij niet hoort, als een dun vliesje op de deellijn of rond uitwerppennen. Oorzaken: te hoge druk, te weinig sluitkracht, te hete en dus te dunne kunststof, of een versleten matrijs waarvan de helften niet meer goed afsluiten.\n\nBraam begint in spleetjes die nauwelijks breder zijn dan de ontluchting. Dat is de balans van de matrijzenmaker, de vakman die matrijzen bouwt en repareert: open genoeg voor lucht, dicht genoeg voor kunststof.',
          ],
          why: [
            'De druk van de smelt duwt de matrijshelften een beetje open. Dunne, hete kunststof past door elke spleet, dus braam ontstaat waar de helften het slechtst sluiten.',
          ],
          simpler: [
            'Denk aan een tube tandpasta die je te hard knijpt. Waar de dop niet goed sluit, komt de pasta langs de rand naar buiten. Zo komt braam waar de helften van de matrijs niet goed afsluiten.',
          ],
          ask: ['r0'],
        },
        {
          id: 'sink',
          title: 'Inzakplekken en vacuümbellen',
          teach: [
            'Een inzakplek, ook wel invalplek, is een deukje boven een dik deel. De huid stolt eerst; de hete kern blijft krimpen en trekt de huid naar binnen. Oorzaken: te weinig nadruk of te korte nadruktijd, een aanspuitpunt dat te vroeg bevriest zodat er niets meer bij kan, of een ontwerp met dikke ribben (verstevigingswandjes) en bussen.\n\nVacuümbellen (voids) zijn hetzelfde probleem binnenin: lege bellen waar de kern van de huid is weggekrompen. Die zie je niet; een röntgenfoto of een doorgezaagd product laat ze zien.',
          ],
          why: [
            'De buitenkant stolt eerst en de hete kern krimpt daarna verder. Die kern trekt de huid naar binnen, vooral boven een dik deel, tenzij nadruk nog kunststof bijperst.',
          ],
          simpler: [
            'Denk aan een appel die opdroogt. De binnenkant krimpt en trekt de schil naar binnen, zodat er rimpels en deuken ontstaan. Zo zakt een product in boven een dik deel waar de kern nog krimpt.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'warp',
          title: 'Kromtrekken komt later',
          teach: [
            'Kromtrekken: het product buigt na het uitwerpen omdat het ongelijk krimpt. Oorzaken: ongelijke wanddikte, één matrijshelft warmer dan de andere, glasvezels die allemaal één kant op liggen, of te warm uitwerpen.\n\nKromtrekken komt vaak pas uren later, als het product afkoelt tot kamertemperatuur. Het kan dus bij de machine door de controle komen en bij de klant afgekeurd worden. Goede bedrijven meten gevoelige producten na een vaste wachttijd, bijvoorbeeld 24 uur.',
          ],
          why: [
            'Krimpt een deel meer dan een ander, dan buigt het product om dat verschil op te vangen. Het krimpen gaat na het uitwerpen door, dus je ziet het vaak pas later.',
          ],
          simpler: [
            'Denk aan een stuk karton dat je aan één kant nat maakt. Die kant verandert meer dan de andere, en het karton buigt om het verschil op te vangen. Zo buigt een product bij ongelijke krimp.',
          ],
          ask: ['r2'],
        },
        {
          id: 'burn',
          title: 'Brandplekken en bindnaden',
          teach: [
            'Brandplekken: zwarte of bruine plekjes aan het eind van de vloeiweg. Opgesloten lucht wordt zo snel samengeperst dat hij heet wordt en de kunststof verschroeit. Een bindnaad is een dun lijntje waar twee vloeifronten, de voorkanten van de stromende kunststof, samenkomen, bijvoorbeeld achter een gat: een zwakke en soms zichtbare plek.\n\nElke fout wijst naar een paar oorzaken. Voordat ze aan de instellingen zitten, vragen goede engineers: welke holte, waar op het product, en sinds wanneer?',
          ],
          why: [
            'Lucht die nergens heen kan, wordt snel samengeperst door de aanstromende kunststof. Samengeperste lucht wordt heet en verschroeit de kunststof. Een bindnaad is zwak doordat de fronten onderweg afkoelen.',
          ],
          simpler: [
            'Denk aan een vuurpomp: een buisje waarin je lucht snel samenperst. De lucht wordt zo heet dat een stukje tondel vlam vat. Zo verschroeit opgesloten lucht de kunststof aan het eind van de vloeiweg.',
          ],
          ask: ['r1'],
        },
        {
          id: 'crate',
          title: 'Braam op een krathoek',
          example: {
            kind: 'worked',
            text: 'Een PP-krat begint na 80.000 shots op één hoek braam te geven. De insteller, de technicus die de pers instelt en bijstelt, zet de sluitkracht van 180 naar 220 ton en de braam is weg. Twee weken later is hij terug, erger.\n\nDe echte oorzaak: de deellijn op die hoek is versleten, dus de helften sluiten daar niet meer af. Meer sluitkracht verstopte het probleem alleen en geeft extra slijtage. De oplossing: matrijs eruit, deellijn repareren in de gereedschapmakerij, de eigen matrijzenwerkplaats, en weer draaien op 180 ton.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Hij loopt niet vol aan het eind van de vloeiweg. Voordat je de druk opschroeft: check de ontluchting.”',
      recall: [
        {
          q: 'Bij spuitgieten perst een machine vloeibare kunststof in een matrijs van twee helften. De sluitkracht houdt die helften op elkaar. Voor dit grote product is die kracht te klein. Wat zie je aan het product?',
          options: ['Kleine deukjes boven de dikke delen', 'Een stukje dat ontbreekt aan het eind', 'Bruine, verbrande plekjes op de rand', 'Een dun randje kunststof langs de naad'],
          answer: 'Een dun randje kunststof langs de naad',
          why: 'De kunststof drukt hard tegen beide helften. Is de sluitkracht te klein, dan gaan ze een kiertje open en loopt er kunststof in. Dat randje heet braam. Ontbreekt er juist een stukje, dan raakte de matrijs niet vol, bijvoorbeeld door te weinig druk.',
        },
        {
          q: 'Een kunststof product heeft brandplekken, steeds op de plek die in de matrijs het laatst volloopt. Wat is de meest waarschijnlijke oorzaak?',
          options: ['Nat materiaal in de kunststof', 'Een nadruktijd die te lang is ingesteld', 'Een sluitkracht die te hoog is ingesteld', 'Lucht die niet door de ontluchting kan'],
          answer: 'Lucht die niet door de ontluchting kan',
          why: 'De kunststof duwt de lucht voor zich uit. Kan die op het eind niet weg, dan wordt hij zo hard samengeperst dat hij gloeiend heet wordt en de kunststof verschroeit. Kijk dus of de sleufjes voor de lucht dichtzitten.',
        },
        {
          q: 'Een kunststof product is recht als het bij de pers wordt gecontroleerd. Bij de klant blijkt het krom. Hoe kan dat?',
          options: ['Controleurs zijn niet goed genoeg getraind', 'Producten blijven uren na het spuitgieten krimpen en buigen', 'De klant gebruikt een andere meetmal dan de fabriek zelf gebruikt', 'Kromtrekken komt bij koud weer meer voor'],
          answer: 'Producten blijven uren na het spuitgieten krimpen en buigen',
          why: 'Een product dat net uit de matrijs komt, is nog warm. Tijdens het afkoelen krimpt het verder, en niet overal evenveel. Controleer het daarom pas als het is afgekoeld, anders keur je iets goed dat nog verandert.',
        },
        {
          q: 'Een gespoten product heeft deukjes boven de dikke delen. Daar krimpt de kern nog als de buitenkant al hard is. Welke aanpassing helpt het meest?',
          options: ['De matrijs met minder kracht dichthouden', 'De matrijs na het koelen sneller openen', 'Langer of harder kunststof blijven bijpersen', 'Meer maalgoed door de kunststof mengen'],
          answer: 'Langer of harder kunststof blijven bijpersen',
          why: 'De krimpende kern laat ruimte over. Pers je kunststof bij zolang de ingang nog open is, dan vult die ruimte zich en trekt de buitenkant niet naar binnen. Dat bijpersen heet nadruk, het deukje een inzakplek.',
        },
        {
          q: 'Vorige maand kwamen de producten goed vol uit een matrijs. Nu ontbreekt er steeds een stukje, aan het eind van de vorm. Aan de instellingen is niets veranderd. Wat is een waarschijnlijke oorzaak?',
          options: ['De kunststof is te heet en te dun geworden', 'De matrijs wordt te zwak dichtgehouden', 'De lucht kan niet meer goed uit de matrijs', 'Het product koelt te lang in de matrijs af'],
          answer: 'De lucht kan niet meer goed uit de matrijs',
          why: 'Als de kunststof binnenkomt, moet de lucht eruit, door heel smalle sleufjes in het staal. Die slibben langzaam dicht. De lucht houdt de kunststof dan tegen, vooral aan het eind. Zo’n onvol product heet een short shot. Hetere, dunnere kunststof vult de vorm juist beter.',
        },
        {
          q: 'Achter een gat in een product stroomt de kunststof aan twee kanten omheen en komt weer samen. Wat laat dat achter?',
          options: ['Een bindnaad, een zwakke plek', 'Een holte in het product', 'Jetting vlak bij het aanspuitpunt', 'Braam rond het gat'],
          answer: 'Een bindnaad, een zwakke plek',
          why: 'Waar twee stroomfronten samenkomen, zijn ze onderweg afgekoeld, dus ze hechten zwak. Het resultaat is een bindnaad achter het gat.',
        },
      ],
      practice: [
        {
          q: 'Een pers spuit hete kunststof in een matrijs, een stalen vorm van twee helften. Vier producten worden afgekeurd. Wat probeert de insteller bij elke fout?',
          kind: 'match',
          pairs: [
            ['Het product is niet helemaal vol: de kunststof stolde te vroeg', 'De kunststof of de matrijs warmer maken'],
            ['Er zit een dun vliesje aan de rand', 'De matrijs met meer kracht dichthouden'],
            ['Er zit een deukje boven een dik deel', 'Langer kunststof blijven bijpersen'],
            ['Er zit een zwart schroeiplekje op', 'De sleufjes schoonmaken waar lucht door weg kan'],
          ],
          why: 'Warme kunststof stroomt verder voordat hij stolt. Het vliesje (braam) loopt door een kier naar buiten. Het deukje (inzakplek) ontstaat doordat de kern krimpt; bijpersen vult dat aan. En lucht die niet weg kan, wordt zo heet dat de kunststof schroeit. Verander één ding tegelijk, dan zie je wat hielp.',
        },
        {
          q: 'Een kunststof bak heeft deukjes, precies boven de dikke stukken. De klant wil weten hoe die ontstaan. Zet in de goede volgorde wat er in de matrijs, de stalen vorm, gebeurt.',
          kind: 'order',
          items: ['De buitenkant stolt tegen de koude matrijs', 'Binnen die vaste huid krimpt de hete kern', 'De krimpende kern trekt de huid naar binnen', 'Boven het dikke deel blijft een deukje zichtbaar'],
          why: 'De buitenkant raakt het koude staal en is het eerst hard. Binnen is het dan nog heet, en wat afkoelt wordt kleiner. De harde huid zit aan die kern vast en wordt mee naar binnen getrokken. Een dun stuk koelt overal bijna even snel af, dus daar zie je het niet.',
        },
      ],
      situation: {
        scene: 'Je zit bij een spuitgieter in een probleemoplossingsoverleg. Een matrijs die een jaar goed liep, geeft ineens braam.\n\nDe ploegleider zegt: “We hebben de sluitkracht verhoogd, opgelost.”',
        ask: 'Wat vraag je?',
        model: 'Mooi dat de afkeur gestopt is, maar wat is er veranderd aan een matrijs die een jaar goed liep? Als materiaal en instellingen hetzelfde zijn, is de deellijn misschien versleten, en meer sluitkracht maakt dat op termijn erger.\n\nHoeveel shots heeft de matrijs gemaakt sinds het laatste onderhoud, en kan de gereedschapmakerij naar die hoek kijken?',
        rubric: [
          'Maakt onderscheid tussen de snelle fix en de oorzaak',
          'Vraagt wat er veranderd is na een lange stabiele periode',
          'Noemt matrijsslijtage en onderhoud als waarschijnlijke oorzaak',
        ],
      },
      sayIt: 'Leg een kwaliteitsengineer uit een andere branche in 60 seconden de vijf meest voorkomende spuitgietfouten uit, met van elk één oorzaak.',
      terms: [
        { term: 'Short shot', def: 'Een product dat niet helemaal gevuld is.' },
        { term: 'Ontluchting', def: 'Heel ondiepe sleufjes in de matrijs, meestal 0,01 tot 0,05 mm diep, die lucht doorlaten maar geen kunststof.' },
        { term: 'Braam', def: 'Dun overtollig kunststof op de deellijn of rond pennen.' },
        { term: 'Inzakplek', def: 'Een deukje in het oppervlak boven een dik deel.' },
        { term: 'Kromtrekken', def: 'Vervorming van het product door ongelijke krimp.' },
        { term: 'Bindnaad', def: 'Een dun lijntje waar twee vloeifronten samenkomen; zwakker en soms zichtbaar.' },
      ],
    },
    {
      id: 'eng.moulding.diagnose',
      gist: 'Zoek de oorzaak met vier vragen: welke holte, waar op het product, elk shot of af en toe, sinds wanneer; verander dan één ding tegelijk.',
      figure: 'eng.moulding.part',
      title: 'De oorzaak van een fout vinden',
      pre: [
        {
          q: 'Een matrijs maakt steeds vier producten tegelijk, elk in een eigen holte. Van de 400 producten van vandaag zijn er 100 niet helemaal vol. Wat zoek je als eerste uit?',
          options: ['Of het materiaal wel droog genoeg was', 'Of de schroef wel genoeg kunststof toevoert', 'Of die 100 uit dezelfde holte komen', 'Of de kunststof wel heet genoeg was'],
          answer: 'Of die 100 uit dezelfde holte komen',
          why: 'Komt het steeds uit één holte, dan zit de oorzaak in de matrijs, bij die holte. Het materiaal, de schroef en de temperatuur zijn voor alle vier gelijk; die gaan pas meetellen als de fout in alle holtes zit. Eén vraag vooraf bespaart dus veel zoeken.',
        },
      ],
      parts: [
        {
          id: 'questions',
          title: 'Vier vragen vooraf',
          teach: [
            'Eerst kijken, dan pas draaien. Vier vragen maken de zoektocht snel kleiner: welke holte, waar op het product, elk shot of af en toe, en sinds wanneer?\n\nEén holte wijst naar de matrijs: het aanspuitpunt, de ontluchting of het koelkanaal van die holte. Alle holtes wijzen naar het proces of het materiaal. Af en toe wijst naar iets instabiels: nat materiaal, een schommelende temperatuur, een lekkende terugslagring. “Sinds wanneer” leg je naast het logboek: een nieuwe partij, een matrijswissel, onderhoud.',
          ],
          why: [
            'Elke vraag sluit een deel van het proces uit. Wat in één holte verschilt, kan niet aan iets liggen wat alle holtes delen.',
          ],
          simpler: [
            'Denk aan lampen in een gang. Valt één lamp uit, dan ligt het aan die lamp. Flikkeren alle lampen, dan ligt het aan de stroom. Zo wijst een fout in één holte naar de matrijs, en in alle holtes naar het proces.',
          ],
          pictures: [
            { id: 'eng.moulding.diagnose.pattern', alt: 'Tabel: één holte wijst naar de matrijs, alle holtes naar het proces of het materiaal, af en toe naar iets instabiels.' },
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'fillstudy',
          title: 'Een vulstudie maken',
          model: { id: 'eng.moulding.diagnose.fillstudy', after: 0 },
          teach: [
            'Een short shot vertelt het meest als je hem expres maakt. Bij een vulstudie doseert de insteller minder en voegt hij in stappen kunststof toe, bijvoorbeeld tot 50, 70, 90 en 95 % vol, en bewaart hij van elke stap één product.\n\nOp een rij laten de producten zien hoe het vloeifront, de voorkant van de stromende kunststof, door de holte loopt: waar het aarzelt, waar twee stromen samenkomen in een bindnaad, en waar lucht opgesloten raakt.',
          ],
          why: [
            'Door minder te doseren stopt de vulling eerder. Een product per stap laat zien hoe de kunststof de holte opvult.',
          ],
          simpler: [
            'Denk aan water dat een zandbak instroomt. Met een foto na elke seconde zie je welke kant het eerst bereikt en waar het blijft hangen. Zo laat een vulstudie zien hoe de kunststof de holte vult.',
          ],
          ask: ['r4'],
        },
        {
          id: 'shapes',
          title: 'Fouten die hun oorzaak tonen',
          teach: [
            'Sommige fouten laten hun oorzaak zien in hun vorm. Jetting is een slangetje bij het aanspuitpunt: de kunststof spuit uit een klein aanspuitpunt de lege ruimte in en vouwt over zichzelf. De oplossing: langzamer beginnen met inspuiten, of een aanspuitpunt dat op een wand gericht is.\n\nEen inzakplek die het ergst is ver van het aanspuitpunt, betekent dat de nadruk daar niet meer komt. Brandplekken helemaal aan het eind van de vulling: de lucht kan daar nergens heen.',
          ],
          why: [
            'De vorm van een fout vertelt hoe de kunststof stroomde. Een slangetje laat zien dat de kunststof los de holte in spoot, en een inzakplek ver weg dat de nadruk niet tot daar komt.',
          ],
          simpler: [
            'Denk aan mayonaise uit een knijpfles met een klein gaatje. Het komt eruit als een slangetje dat over zichzelf vouwt. Zo laat jetting zien dat de kunststof uit een klein aanspuitpunt de lege ruimte in spuit.',
          ],
          pictures: [
            { id: 'eng.moulding.diagnose.shape', alt: 'Tabel van drie fouten die hun oorzaak in hun vorm laten zien: jetting, inzakplek en brandplekken.' },
          ],
          ask: ['r5'],
        },
        {
          id: 'onechange',
          title: 'Eén ding tegelijk veranderen',
          teach: [
            'Verander dan één ding tegelijk, en wacht tot het proces weer stabiel is. Na een wijziging in snelheid of druk is dat zo’n tien shots. Na een temperatuurwijziging duurt het veel langer, vaak 20 tot 30 minuten, want staal warmt langzaam op.\n\nLabel de producten van elke stap, zet de wijziging in het logboek, en draai hem terug als hij niet hielp. Drie wijzigingen tegelijk kunnen het product redden, maar niemand leert wat de oorzaak was.',
          ],
          why: [
            'Een wijziging werkt pas als het hele systeem het heeft overgenomen. Staal warmt langzaam op, dus een temperatuurwijziging heeft veel meer tijd nodig dan een drukwijziging.',
          ],
          simpler: [
            'Denk aan het afstellen van een radio. Draai je alle knoppen tegelijk, dan weet je niet welke het goed deed. Eén knop tegelijk en wachten tot het geluid is gestabiliseerd, laat zien wat werkt.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'limit',
          title: 'Een grensmonster',
          teach: [
            'Fouten geven ook discussie over wat nog goed is. Een grensmonster lost dat op: een product precies op de grens, bijvoorbeeld een bindnaad die op armlengte net zichtbaar is, getekend door kwaliteit en bewaard bij de machine.\n\nOperators vergelijken met het grensmonster in plaats van elk product zelf te beoordelen, en hetzelfde product krijgt in elke dienst hetzelfde oordeel.',
          ],
          why: [
            'Zonder een gedeelde grens beoordeelt ieder zijn eigen oog. Een bewaard voorbeeld op de grens maakt het oordeel voor alle diensten gelijk.',
          ],
          simpler: [
            'Denk aan een foto op een menukaart van hoe een gerecht eruit moet zien. Elke kok maakt het dan op dezelfde manier. Zo geeft een grensmonster elke dienst dezelfde maat voor goed en fout.',
          ],
          ask: ['r3'],
        },
        {
          id: 'lid',
          title: 'Een deksel met short shots',
          example: {
            kind: 'worked',
            text: 'Een PP-deksel draait in een 4-voudige matrijs. Ongeveer één op de 20 shots heeft een short shot, steeds in holte 2. Eén op 20 shots is 5 % van de shots, en met één slecht product op de vier per shot is dat 5 % / 4 = 1,25 % van alle producten.\n\nEén holte en af en toe: de oorzaak zit in de matrijs en is instabiel. De heetkanaal-spuitmond van holte 2 schommelt tussen 225 en 245 °C, terwijl hij op 240 °C staat: de temperatuurvoeler (thermocouple) zit los. De nachtdienst had de inspuitdruk 10 % opgeschroefd, en nu geeft holte 1 braam. Voeler vastzetten, drukwijziging terugdraaien.',
          },
          ask: ['r0'],
        },
      ],
      said: 'Wat engineers zeggen: “Welke holte, en sinds wanneer? Niemand komt aan de instellingen tot we dat weten.”',
      recall: [
        {
          q: 'Een matrijs maakt acht producten per shot. In ongeveer één op de tien shots is het product uit één holte niet vol. Hoeveel van alle producten is afkeur, vergeleken met die 10% van de shots?',
          options: ['Veel lager: per shot is één van de acht producten slecht', 'Even hoog als het percentage shots, want de shots tellen mee', 'Hoger, omdat de holtes elkaar onderling beïnvloeden', 'Niet te bepalen zonder te weten welke holte'],
          answer: 'Veel lager: per shot is één van de acht producten slecht',
          why: 'Een slecht shot bevat maar één slecht product. Het deel van alle producten is dus een fractie van het deel van de shots.',
        },
        {
          q: 'Sinds vanochtend acht uur raakt geen enkele holte van de matrijs meer helemaal vol. In het logboek staat: maandag matrijs schoongemaakt, vandaag zeven uur een nieuwe zak kunststof in de droger. Waar kijk je eerst naar?',
          options: ['Naar de luchtafvoer van de holtes, die nu dicht kan zitten', 'Naar het vocht en de soort van de kunststof', 'Naar de kracht waarmee de matrijs wordt dichtgehouden', 'Naar de pennen die het product eruit duwen'],
          answer: 'Naar het vocht en de soort van de kunststof',
          why: 'Alle holtes hebben tegelijk last, en het begon vlak na de nieuwe zak. Na het schoonmaken ging het dagen goed, en een verstopte luchtafvoer raakt meestal één holte. Leg het moment van een fout dus naast het logboek: wat veranderde er vlak daarvoor?',
        },
        {
          q: 'De insteller zet de matrijstemperatuur 10 °C hoger. Wanneer kan de insteller het effect beoordelen?',
          options: ['Na het volgende shot, want de pers meet direct', 'Na ongeveer drie shots, zoals bij een drukwijziging', 'Als het staal op temperatuur is, na 20 tot 30 minuten', 'Pas de volgende dag, als de insteller terug is'],
          answer: 'Als het staal op temperatuur is, na 20 tot 30 minuten',
          why: 'Staal warmt langzaam op; producten van voor die tijd zeggen niets over de nieuwe instelling.',
        },
        {
          q: 'Naast een pers hangt een product met een klein krasje, met een label: “grensmonster”. Waarvoor gebruiken operators het?',
          hint: 'Let op het woord grens. Een grens tussen wat, en wie heeft die elke dienst nodig?',
          options: ['Om te zien hoe het eerste product van de order was', 'Om te zien wat nog net goed genoeg is om te leveren', 'Om te zien waar het onderhoud op moet letten', 'Om te zien hoe een perfect product eruitziet'],
          answer: 'Om te zien wat nog net goed genoeg is om te leveren',
          why: 'Bij een krasje heeft iedereen een eigen mening. Met een echt voorbeeld ernaast keurt elke ploeg hetzelfde goed en af. Aan een perfect product heb je dan weinig: dat zegt niet hoeveel afwijking nog mag.',
        },
        {
          q: 'Bij een vulstudie vul je de matrijs expres maar voor een deel, in stappen, en bewaar je van elke stap een product. Wat laten die producten op een rij zien?',
          hint: 'Denk aan een stripverhaal: elk plaatje is een moment. Wat volg je van plaatje tot plaatje?',
          options: ['Hoe vochtig het materiaal was', 'Hoeveel de kunststof kost per gemaakt stuk', 'Hoe snel de koeling werkt', 'Hoe het vloeifront door de holte loopt'],
          answer: 'Hoe het vloeifront door de holte loopt',
          why: 'Elk product stopt op een ander moment van de vulling. Samen laten ze zien waar de kunststof aarzelt en waar lucht blijft zitten.',
        },
        {
          lintOk: 'A sink mark comes from shrinkage, so cooling time is where many people look first.', q: 'De kunststof komt aan één kant de holte in. Een dik product heeft een deuk, en die is het diepst aan de andere kant, ver van die ingang. Wat is er waarschijnlijk aan de hand?',
          options: ['De producten koelen langer dan nodig is', 'De matrijs wordt bij de ingang te zwak dichtgehouden', 'De korrels waren bij het smelten te nat', 'De druk van het bijpersen haalt het verre einde niet'],
          answer: 'De druk van het bijpersen haalt het verre einde niet',
          why: 'Een dikke kern krimpt, en bijpersen moet die ruimte vullen. Ver van de ingang is de kunststof soms al te stijf om de druk door te geven, en daar wordt de deuk dus het diepst. Bij nat materiaal zie je eerder strepen dan een deuk.',
        },
      ],
      practice: [
        {
          q: 'Je zoekt de oorzaak van afkeur bij een spuitgietpers. Waar wijst elk antwoord op je vragen naar?',
          kind: 'match',
          pairs: [
            ['Het zit in één holte', 'De matrijs: aanspuitpunt, ontluchting of koeling'],
            ['Het zit in alle holtes', 'Het proces of het materiaal'],
            ['Het komt af en toe', 'Iets instabiels, zoals vocht of een lekkende terugslagring'],
            ['Het begon op een bepaald moment', 'Het logboek: partij, wissel of onderhoud'],
          ],
          why: 'Wat maar één holte heeft, zoals haar eigen ingang, kan maar één holte bederven. Kunststof en instellingen delen ze allemaal. Komt en gaat de fout, dan schommelt er iets. Heeft hij een begin, dan is er toen iets veranderd, en dat staat in het logboek.',
        },
        {
          q: 'Een product is niet goed en je wilt proberen of een andere instelling helpt. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Eén instelling veranderen', 'Wachten tot het proces na die verandering stabiel is', 'De producten van dat stabiele proces labelen en loggen', 'Terugdraaien als die producten niet beter zijn'],
          why: 'Verander je twee dingen, dan weet je niet welk hielp. Beoordeel je te vroeg, dan meet je de overgang en niet de nieuwe instelling. En draai je een mislukte poging niet terug, dan zoek je verder vanaf een slechter punt.',
        },
      ],
      situation: {
        scene: 'Tijdens een gemba walk laat een operator je een bak producten met short shots zien. De insteller heeft net in één keer de inspuitsnelheid, de smelttemperatuur en de nadruk veranderd, en de producten zien er weer goed uit.\n\nDe ploegleider is tevreden.',
        ask: 'Wat vraag je?',
        model: 'Mooi dat de producten weer goed zijn. Welke holte had de short shots, en sinds wanneer? Als het één holte was, zit de oorzaak waarschijnlijk in de matrijs en verstoppen drie instelwijzigingen hem alleen.\n\nKunnen we de drie wijzigingen in het logboek zetten, en ze morgen één voor één terugdraaien om te zien welke er echt toe deed? Dan weten we wat we blijvend moeten oplossen.',
        rubric: [
          'Vraagt welke holte en sinds wanneer',
          'Wijst erop dat drie wijzigingen tegelijk de oorzaak verstoppen',
          'Stelt voor één ding tegelijk te veranderen en het te loggen',
        ],
      },
      sayIt: 'Leg een nieuwe insteller in 60 seconden uit hoe je een fout onderzoekt voordat je aan de instellingen komt.',
      terms: [
        { term: 'Vloeifront', def: 'De voorkant van de kunststof terwijl die door de holte stroomt.' },
        { term: 'Vulstudie', def: 'Een reeks bewust onvolledige shots, in stappen gevuld, die laat zien hoe de holte volloopt.' },
        { term: 'Jetting', def: 'Een slangetje bij het aanspuitpunt, waar kunststof de lege ruimte in spoot en over zichzelf vouwde.' },
        { term: 'Grensmonster', def: 'Een product op de grens van goed, getekend door kwaliteit en bewaard bij de machine.' },
      ],
    },
    {
      id: 'eng.moulding.warpage',
      gist: 'Kromtrekken is ongelijke krimp door dikte, temperatuurverschil en vezeloriëntatie; het proces lost het maar beperkt op, een staalwijziging is blijvend maar duur.',
      film: 'eng.moulding.warpage',
      figure: 'eng.moulding.part',
      title: 'Kromtrekken en maatverloop',
      pre: [
        {
          q: 'Een plat deksel komt krom uit de matrijs. De ene helft van de matrijs is 60 °C en de andere 40 °C. Naar welke kant buigt het deksel?',
          options: ['Naar de koudere helft: die koelt sneller', 'Naar de warmere helft: die krimpt meer', 'Het blijft vlak: het verschil doet niets', 'Het deksel draait om zijn lange as'],
          answer: 'Naar de warmere helft: die krimpt meer',
          why: 'De warmere kant koelt langzamer af en krimpt meer, dus trekt hij het deksel naar zich toe.',
        },
      ],
      parts: [
        {
          id: 'sources',
          title: 'Drie bronnen van ongelijke krimp',
          teach: [
            'Kromtrekken is altijd ongelijke krimp: het ene deel van het product krimpt meer dan het andere, en het product buigt om dat verschil op te vangen. Er zijn drie bronnen.\n\nDikte: dikke delen blijven langer heet en krimpen meer. Temperatuur: de kant die langzamer afkoelt krimpt meer, dus buigt het product naar de warmere matrijshelft; zo’n 10 °C verschil tussen de helften kan al genoeg zijn. Oriëntatie: glasvezels remmen de krimp in de vloeirichting, dus krimpt het product dwars daarop twee tot drie keer zoveel.',
          ],
          why: [
            'Een deel dat meer krimpt trekt het product naar zich toe. Dikte, temperatuur en vezels zorgen elk voor een ander deel dat meer krimpt.',
          ],
          simpler: [
            'Denk aan de strip in een oude thermostaat, gemaakt van verschillende metalen die op elkaar zijn gelijmd. Wordt de strip warm, dan zet het ene metaal meer uit dan het andere en buigt de strip. Zo buigt een product waar het ene deel meer krimpt dan het andere, door dikte, temperatuur of vezels.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'corner',
          title: 'Het hoekeffect bij bakken',
          teach: [
            'Bakken laten het hoekeffect zien. De binnenhoek van de stalen kern (core) is moeilijk te koelen, dus hoopt de warmte zich daar op. De binnenkant van de hoek krimpt meer en trekt de wanden naar binnen: een bak die op 90° is ontworpen, komt eruit met wanden die naar binnen hellen.\n\nDe oplossingen zitten in het staal: meer koeling in de kern, bijvoorbeeld water dat erin op en neer wordt geleid, of de matrijzenmaker zet de hoek iets open zodat het product naar 90° krimpt.',
          ],
          why: [
            'De kern steekt in de binnenhoek van de bak en kan daar de warmte slecht kwijt. Het heetste deel krimpt het meest en trekt de wanden naar zich toe.',
          ],
          simpler: [
            'Denk aan een tent waarvan het doek aan een hoek strak wordt getrokken. De wanden trekken naar binnen. Zo trekt de krimp bij de heetste binnenhoek de wanden van een bak naar binnen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'shrink',
          title: 'Verwerkingskrimp en conditioneren',
          teach: [
            'Verwerkingskrimp is het verschil tussen de holte en het product, gemeten als het product is afgekoeld, meestal na 24 uur. Nakrimp, het langzame krimpen dat nog dagen of weken doorgaat, komt daarbovenop, het meest bij semi-kristallijne kunststoffen in een koude matrijs.\n\nPolyamide neemt bovendien water op uit de lucht en zwelt. Daarom meet je producten na conditioneren: ze een vaste tijd in een vast klimaat bewaren, bijvoorbeeld 23 °C en 50 % luchtvochtigheid, zodat elke meting vanuit dezelfde toestand begint.',
          ],
          why: [
            'Een product dat nog warm is of nog water opneemt, is niet op maat. Alleen met een vaste tijd en een vast klimaat meet elke meting hetzelfde.',
          ],
          simpler: [
            'Denk aan een badstof handdoek. Droog is de stof stijf, nat zwelt ze op. Wil je de maat vergelijken, dan meet je de handdoek steeds in dezelfde toestand. Zo meet je polyamide pas na conditioneren.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'choice',
          title: 'Proces of staal aanpassen',
          teach: [
            'De procesengineer beslist wat hij in het proces oplost en wat in het staal. Proceshefbomen, zoals gelijke matrijstemperaturen of meer nadruk, kosten cyclustijd en gaan maar tot een grens. Staalwijzigingen, zoals betere koeling of een ander aanspuitpunt, zijn blijvend, maar kosten geld en een week.\n\nGangbaar: eerst het proces stabiel, dan geconditioneerde producten op een meetmal (fixture) meten, en dan één keer het staal corrigeren. Nieuwe holtes worden staalveilig (steel-safe) gebouwd: afwijkend naar de kant waar corrigeren staal wegnemen betekent.',
          ],
          why: [
            'Een proceswijziging werkt tegen de krimp in en kost cyclustijd. Een staalwijziging verandert de oorzaak zelf, maar vraagt geld en tijd.',
          ],
          simpler: [
            'Denk aan een jurk die niet past. Je kunt de naden uitleggen, wat snel gaat maar beperkt is, of een nieuw patroon knippen, wat blijvend is maar duurder. Zo kies je tussen het proces en het staal.',
          ],
          ask: ['r3'],
        },
        {
          id: 'cover',
          title: 'Een glasgevulde kap',
          example: {
            kind: 'faded',
            text: 'Een kap van PA6 met 30 % glasvezel meet 200 × 100 mm, aangespoten aan één korte kant, dus de vezels liggen langs de 200 mm. Neem een krimp aan van zo’n 0,3 % in de vloeirichting en 0,7 % dwars erop, gangbare datasheetwaarden voor zo’n type.\n\nDe matrijzenmaker nam één gemiddelde factor, 0,5 %, voor beide: staal 200 × 1,005 = 201,0 mm en 100 × 1,005 = 100,5 mm. In de vloeirichting wordt het product 201,0 × (1 − 0,003) = 200,4 mm: 0,4 mm te lang.',
            ask: 'Hoe breed wordt het product, en welke staalmaten hadden 200 × 100 mm opgeleverd?',
            reveal: 'Dwars op de vloeirichting: 100,5 × (1 − 0,007) = 99,8 mm, 0,2 mm te smal. Staal per richting had 200 × 1,003 = 200,6 mm en 100 × 1,007 = 100,7 mm moeten zijn. Daarom vragen matrijzenmakers de krimp per richting.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Geen staal wegnemen op de producten van vanochtend. Eerst conditioneren, op de mal meten, en dan corrigeren we één keer.”',
      recall: [
        {
          q: 'Een plaat van kunststof met glasvezels trekt krom: hij krimpt veel meer in de breedte dan in de lengte. De plaat is overal even dik, en beide matrijshelften zijn even warm. Wat zit er waarschijnlijk achter?',
          options: ['De meeste vezels liggen in de lengte van de plaat', 'De meeste vezels liggen in de breedte van de plaat', 'De plaat komt nog te warm uit de matrijs', 'De plaat neemt na het spuiten vocht op uit de lucht'],
          answer: 'De meeste vezels liggen in de lengte van de plaat',
          why: 'Glas krimpt bijna niet en houdt de kunststof langs de vezel vast. Dwars erop houdt niets de krimp tegen. Een te warme plaat krimpt meer, maar dan in beide richtingen. De vezels gaan liggen zoals de kunststof stroomt, dus met een andere ingang in de matrijs verander je ook hoe de plaat trekt.',
        },
        {
          q: 'Een spuitgegoten bak is ontworpen met rechte wanden. Na het uitwerpen hellen de wanden bij de hoeken naar binnen. Wat is de waarschijnlijkste oorzaak?',
          options: ['Te veel sluitkracht op de matrijs', 'Een te korte doseerslag van de schroef', 'Nat materiaal in de wanden van de bak', 'Warmte die ophoopt in de binnenhoek'],
          answer: 'Warmte die ophoopt in de binnenhoek',
          why: 'De hete binnenhoek krimpt meer en trekt de wanden naar binnen: het hoekeffect.',
        },
        {
          q: 'Producten van nylon liggen eerst een vaste tijd in een ruimte met een vaste temperatuur en vochtigheid. Pas daarna worden ze gemeten. Waarom?',
          options: ['Dan verdwijnt de olie van de pers uit het nylon', 'Dan is het nylon harder en buigt het minder bij het meten', 'Nylon zwelt door vocht, en zo meet je steeds hetzelfde', 'Dan is het nylon klaar met krimpen en blijft de maat vast'],
          answer: 'Nylon zwelt door vocht, en zo meet je steeds hetzelfde',
          why: 'Nylon neemt vocht op uit de lucht en wordt dan iets groter. Zonder vaste omstandigheden meet hetzelfde product op een natte dag anders dan op een droge, en lijkt het proces te schommelen. Dit wachten heet conditioneren.',
        },
        {
          q: 'Een nieuw kunststof product komt krom uit de matrijs. Het staal van de matrijs aanpassen is duur en moeilijk terug te draaien. Wat doe je eerst?',
          options: ['Het staal aanpassen op de maten van de eerste proef', 'Zorgen dat elk shot gelijk is, en dan pas de producten meten', 'De matrijs harder dichtdrukken tot het product vlak wordt', 'Een andere kunststof kiezen die minder krimpt bij het afkoelen'],
          answer: 'Zorgen dat elk shot gelijk is, en dan pas de producten meten',
          why: 'Is elk product anders krom, dan weet je niet welke afwijking je in het staal moet wegwerken. Eerst een rustig proces en afgekoelde producten, dan meten, dan één keer het staal. Harder dichtdrukken verandert niets aan de krimp.',
        },
        {
          q: 'Een kap van glasgevulde kunststof trekt krom doordat de vezels vooral in één richting liggen. Wat verander je om die oorzaak zelf aan te pakken?',
          options: ['Een andere plek voor het aanspuitpunt', 'Een hogere nadrukdruk op het product', 'Een lagere temperatuur voor de matrijshelften', 'Een langere droogtijd voor de korrels'],
          answer: 'Een andere plek voor het aanspuitpunt',
          why: 'De vezels volgen de stroming, en het aanspuitpunt bepaalt hoe die loopt. Een andere plek verandert de oriëntatie zelf, terwijl procesinstellingen alleen tegen de krimp in werken.',
        },
      ],
      practice: [
        {
          q: 'Een product trekt krom als het ene deel meer krimpt dan het andere. Wat gebeurt er bij elke oorzaak?',
          kind: 'match',
          pairs: [
            ['Verschil in wanddikte', 'Dikke delen krimpen meer'],
            ['Verschil in matrijstemperatuur', 'De langzamer afkoelende kant krimpt meer'],
            ['Richting van de vezels', 'Vezels remmen de krimp in de vloeirichting'],
            ['Binnenhoek (hoekeffect)', 'Warmte hoopt zich op in de binnenhoek van de kern'],
          ],
          why: 'Een product blijft vlak als alles evenveel krimpt. Wat dik is of langzaam afkoelt, krimpt meer en trekt de rest mee. Vezels doen het omgekeerde: die houden de krimp juist tegen. Zoek dus welke plek anders krimpt dan zijn buren.',
        },
        {
          q: 'Een nieuw product trekt krom en je wilt de matrijs erop laten aanpassen. Zet de gangbare aanpak in de goede volgorde.',
          kind: 'order',
          items: ['Zorgen dat het proces elk shot hetzelfde doet', 'Producten uit dat proces een vaste tijd laten liggen', 'Die producten daarna op een meetmal meten', 'Het staal in één keer aanpassen op die maten'],
          why: 'Schommelt het proces, dan is elk product anders krom en meet je toeval. Warme producten krimpen nog, dus die laat je eerst liggen. Staal wegfrezen draai je niet terug, en daarom komt dat pas als de maten vaststaan.',
        },
      ],
      situation: {
        scene: 'Een klant klaagt dat een glasgevulde behuizing niet past. In het overleg wil de matrijzenmaker de matrijs vandaag naar de gereedschapmakerij sturen om de holte te corrigeren, op basis van producten die een uur na het spuiten zijn gemeten.\n\nDe productiemanager kijkt naar jou.',
        ask: 'Wat zeg je?',
        model: 'Ik snap dat we snel willen handelen, maar producten die na een uur zijn gemeten krimpen nog, en glasgevulde producten krimpen in de vloeirichting anders dan dwars erop.\n\nKunnen we eerst de procesinstellingen vastzetten, een set producten 24 uur conditioneren en op de mal van de klant meten? Dan corrigeert de matrijzenmaker één keer, op cijfers die we vertrouwen, in plaats van twee keer.',
        rubric: [
          'Legt uit dat warme producten nog niet hun eindmaat hebben',
          'Vraagt om geconditioneerde producten, gemeten op een mal',
          'Mikt op één staalcorrectie in plaats van proberen',
        ],
      },
      sayIt: 'Leg een productontwerper in 60 seconden uit waarom een glasgevuld product niet de maat van de holte krijgt.',
      terms: [
        { term: 'Ongelijke krimp', def: 'Het ene deel van een product krimpt meer dan het andere; de oorzaak van kromtrekken.' },
        { term: 'Hoekeffect', def: 'Wanden van een bak die naar binnen hellen doordat warmte zich ophoopt in de binnenhoek van de kern.' },
        { term: 'Verwerkingskrimp', def: 'Het verschil tussen de maat van de holte en die van het product, gemeten na afkoelen.' },
        { term: 'Conditioneren', def: 'Producten een vaste tijd in een vast klimaat bewaren voordat je ze meet.' },
      ],
    },
    {
      id: 'eng.moulding.defectdata',
      gist: 'Een fout blijvend oplossen vraagt een grondoorzaak die met data is bewezen, een bekend procesvenster en bewaking; een DOE en holtedruksensor helpen daarbij.',
      figure: 'eng.moulding.part',
      title: 'Fouten blijvend oplossen',
      pre: [
        {
          q: 'Een engineer test vier instellingen, elk op een lage en een hoge waarde, in alle combinaties. Hoeveel runs zijn dat?',
          options: ['8', '12', '16', '4'],
          answer: '16',
          why: 'Twee waarden voor elk van vier instellingen: 2 × 2 × 2 × 2 = 16 combinaties.',
        },
      ],
      parts: [
        {
          id: 'lasting',
          title: 'Een blijvende oplossing',
          teach: [
            'Sommige fouten komen om de paar maanden terug, en elke keer “lost” iemand ze op met een instelling. Een fout die blijvend is opgelost, heeft drie delen: de grondoorzaak bewezen met data, het procesvenster eromheen bekend, en bewaking die de fout vangt voordat de klant dat doet.\n\nDe probleemoplosstappen zelf, van indammen tot grondoorzaak, leert de kwaliteitsmodule. Deze les gaat over de spuitgietgereedschappen die daar input voor leveren.',
          ],
          why: [
            'Een instelling die toevallig werkt, verbergt de oorzaak. Pas als de oorzaak met data is bewezen, kun je zeker zijn dat de fout niet terugkomt.',
          ],
          simpler: [
            'Denk aan een lekkende kraan die je telkens met een nieuw ringetje repareert. De lekkage komt terug zolang je de echte oorzaak niet kent. Zo komt een fout terug als alleen een instelling is gewijzigd.',
          ],
          pictures: [
            { id: 'eng.moulding.defectdata.solved', alt: 'Drie stappen van een blijvend opgeloste fout: bewezen grondoorzaak, bekend procesvenster, bewaking.' },
          ],
          ask: ['r4'],
        },
        {
          id: 'doe',
          title: 'Een DOE: meer tegelijk',
          teach: [
            'Een DOE, design of experiments (proefopzet), verandert meerdere instellingen tegelijk volgens een vast patroon. Drie instellingen op twee waarden: 2 × 2 × 2 = 8 runs.\n\nHet hoofdeffect van een instelling is het gemiddelde resultaat op de hoge waarde min het gemiddelde op de lage. Een interactie betekent dat het effect van de ene instelling afhangt van de andere: meer nadruk kan inzakken flink verminderen bij een lage smelttemperatuur en nauwelijks bij een hoge. Eén instelling tegelijk mist dat.',
          ],
          why: [
            'Verander je alles volgens een plan, dan vergelijk je elke combinatie met de rest. Zo zie je ook of het effect van de ene instelling van een andere afhangt.',
          ],
          simpler: [
            'Denk aan een cake bakken met een korte of lange baktijd in een hete of koelere oven. Probeer je alle combinaties, dan zie je ook of een hete oven alleen helpt bij een korte baktijd. Zo laat een DOE zien hoe instellingen elkaar beïnvloeden.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'sensor',
          title: 'Druk in de holte meten',
          model: { id: 'eng.moulding.defectdata.sensor', after: 0 },
          teach: [
            'Een holtedruksensor zit in de matrijs en meet de druk van de kunststof in de holte, shot na shot. Zijn curve laat vullen, nadrukken en koelen zien zoals het product ze ervaart.\n\nDe eigen signalen van de machine, hydraulische druk en schroefpositie, staan een stap verder weg: een lekkende terugslagring of een koude spuitmond kan veranderen wat de holte bereikt, terwijl die signalen nauwelijks bewegen. Een sensor aan het eind van de vulling ziet een short shot direct, voordat iemand naar het product kijkt.',
          ],
          why: [
            'De sensor zit op de plek waar het product ontstaat. Signalen van de machine staan een stap verder weg en missen wat daar tussen verandert.',
          ],
          simpler: [
            'Denk aan een kernthermometer in een rollade. De thermometer meet wat er binnenin gebeurt, terwijl de knop van het fornuis dat niet laat zien. Zo meet een holtedruksensor wat het product echt voelt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'monitor',
          title: 'Grenzen voor procesbewaking',
          teach: [
            'Procesbewaking vergelijkt waarden van elk shot, zoals restkussen, vultijd, piekdruk en holtedruk, met grenzen. Een shot buiten de grenzen wordt automatisch uitgesorteerd, bijvoorbeeld met een klep onder de matrijs.\n\nDe grenzen bepalen of het werkt. Te krap, en valse alarmen maken dat operators het uitzetten. Te ruim, en slechte producten glippen erdoor. Gangbaar: zet de grenzen op de data van een run waarvan je weet dat die goed was, en kijk ze na de eerste weken opnieuw na.',
          ],
          why: [
            'Een grens beslist wat er als slecht wordt gezien. Een grens op echte data van een goede run houdt echte fouten wel en losse schommelingen buiten.',
          ],
          simpler: [
            'Denk aan een rookmelder die te gevoelig staat. Bij elke pan gaat de melder af, en dan haal je de batterij eruit. Staat de melder te ruim, dan gaat die niet af bij echt vuur. Zo is een goede grens van belang.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'business',
          title: 'Wat het een manager oplevert',
          teach: [
            'Voor een manager is dit een investering: sensoren in elke kritische matrijs, een bewakingssysteem en iemand die de data leest. Het loont waar een slecht product duur is, bij medische of veiligheidsdelen, of bij een klant die elke klacht doorbelast.\n\nGeloofwaardige vragen: welk signaal vertelt je dat een product slecht is voordat het de pers verlaat? Wat liet de DOE zien als grootste factor? Hoeveel shots heeft de bewaking vorige maand uitgesorteerd, en waren die echt slecht?',
          ],
          why: [
            'Bewaking heeft vaste kosten per matrijs, wat het product ook waard is. De besparing is de afkeur en klachten die het voorkomt, en die groeit met wat één slecht product kost.',
          ],
          simpler: [
            'Denk aan een juwelier die een alarm neemt. Bij dure sieraden loont dat, bij een lege la niet. Zo loopt een duur bewakingssysteem alleen voordelig als een slecht product veel kost.',
          ],
          ask: ['r1'],
        },
        {
          id: 'dome',
          title: 'Inzakplekken op een kap',
          example: {
            kind: 'faded',
            text: 'Inzakplekken op een kap. Een DOE met twee instellingen op twee waarden, 4 runs, met de diepte van de inzakplek in micrometer (µm, een duizendste millimeter). Lage druk, korte tijd: 40 µm. Hoge druk, korte tijd: 30 µm. Lage druk, lange tijd: 24 µm. Hoge druk, lange tijd: 10 µm.\n\nHet hoofdeffect van de nadruk is −12 µm: gemiddelde op hoog (30 + 10) / 2 = 20 µm, min gemiddelde op laag (40 + 24) / 2 = 32 µm.',
            ask: 'Wat is het hoofdeffect van de nadruktijd, en welke instelling is de grootste hefboom?',
            reveal: 'Lange tijd: (24 + 10) / 2 = 17 µm; korte tijd: (40 + 30) / 2 = 35 µm; hoofdeffect −18 µm. De nadruktijd is de grotere hefboom, dus het aanspuitpunt was nog niet bevroren. Druk helpt iets meer bij de lange tijd (−14 tegen −10 µm): een kleine interactie.',
          },
          pictures: [
            { id: 'eng.moulding.defectdata.doe', alt: 'Raster van de diepte van de inzakplek in micrometer voor lage en hoge druk tegen korte en lange tijd.' },
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Volgens de DOE is het de nadruktijd, niet de druk. En de sensor aan het eind van de vulling ziet het eerder dan de klant.”',
      recall: [
        {
          q: 'Een engineer wil weten wat nadruk en smelttemperatuur met inzakplekken doen. Hij kan ze apart testen, één tegelijk. Hij kan ze ook volgens een plan samen veranderen, in een proefopzet (DOE). Wat laat alleen de DOE hem zien?',
          options: ['Of het effect van nadruk afhangt van de temperatuur', 'Of een hogere nadruk minder inzakplekken geeft', 'Of een hogere temperatuur meer inzakplekken geeft', 'Of dezelfde instelling twee keer hetzelfde geeft'],
          answer: 'Of het effect van nadruk afhangt van de temperatuur',
          why: 'Misschien helpt meer nadruk bij koele kunststof veel en bij hete nauwelijks. Zo’n interactie zie je pas als je beide samen verandert. Het effect van één instelling, of het verschil tussen twee gelijke runs, vind je ook als je er één tegelijk test.',
        },
        {
          lintOk: 'A mould that rarely runs is the one easy option beside large numbers and press breakdowns.', q: 'Een systeem dat elk product tijdens het spuiten controleert, is duur. Bij welke matrijs verdient het zich het snelst terug?',
          options: ['Bij een deel van een beademingsapparaat', 'Bij bekertjes die je achteraf makkelijk sorteert', 'Bij een pers die vaak met storing stilstaat', 'Bij een matrijs die twee keer per jaar draait'],
          answer: 'Bij een deel van een beademingsapparaat',
          why: 'Komt er één slecht deel bij een patiënt terecht, dan zijn de gevolgen groot en kost terughalen veel geld. Een slecht bekertje kost een paar cent. Storingen aan de pers los je niet op door de producten te controleren.',
        },
        {
          q: 'De meters van een pers zijn pas geijkt en geven normale waarden. Toch zijn sommige producten niet helemaal vol. Een druksensor in de holte van de matrijs merkt dat wel. Hoe komt dat?',
          hint: 'Waar meten de signalen van de machine, en waar ontstaat het product?',
          options: ['Hij reageert sneller dan de sensoren van de pers', 'Hij meet de druk op de plek waar het product ontstaat', 'Hij meet nog door terwijl het product al afkoelt', 'Hij vergelijkt het shot met de vorige honderd shots'],
          answer: 'Hij meet de druk op de plek waar het product ontstaat',
          why: 'De pers meet bij zichzelf, vóór de matrijs. Lekt er onderweg iets of is de spuitmond te koud, dan komt er minder druk in de holte aan zonder dat de pers iets vreemds ziet. Meten tijdens het afkoelen helpt bij krimp, maar hier ging het al mis bij het vullen.',
        },
        {
          q: 'Procesbewaking sorteert elk shot uit dat buiten ingestelde grenzen valt. De operators hebben haar uitgezet, omdat ze vaak loos alarm gaf. Wat is een betere oplossing?',
          options: ['De bewaking uit laten staan', 'Nieuwe grenzen zetten op een run die goed was', 'De grenzen verruimen tot er geen alarm meer is', 'Het product met de hand controleren'],
          answer: 'Nieuwe grenzen zetten op een run die goed was',
          why: 'Op een run die goed was, zie je hoe veel het proces normaal schommelt. Grenzen net daarbuiten laten goede shots met rust en vangen de slechte. Verruim je tot het stil is, dan glippen er ook slechte shots door.',
        },
        {
          q: 'Een spuitgietfout komt al jaren om de paar maanden terug. Na een nieuwe instelling is hij nu verdwenen. Wat geeft je het meeste vertrouwen dat hij wegblijft?',
          options: ['Een maand productie waarin de fout niet voorkwam', 'Een goedgekeurde proefserie met de nieuwe instelling', 'Een extra controle op deze fout, direct bij de pers', 'Een oorzaak die met metingen is aangetoond'],
          answer: 'Een oorzaak die met metingen is aangetoond',
          why: 'Deze fout bleef vaker maanden weg, dus een goede maand of proefserie kan toeval zijn. Ken je de oorzaak uit metingen, dan weet je wat je moet bewaken. Een extra controle is nuttig zolang je de oorzaak zoekt, maar vangt de fout alleen op.',
        },
        {
          q: 'In een proefopzet (DOE) test je op een pers een korte en een lange nadruktijd: hoelang de pers blijft nadrukken. Je meet hoeveel het product krimpt. In de uitslag staat het “hoofdeffect” van de nadruktijd. Wat zegt dat getal?',
          hint: 'Een effect is iets wat je aan het resultaat merkt. Wat wil een procesengineer weten voordat hij aan de nadruktijd draait?',
          options: ['Hoeveel het product krimpt bij de beste nadruktijd', 'Of de nadruktijd samenwerkt met een andere instelling', 'Hoeveel de krimp gemiddeld verschilt tussen kort en lang', 'Welk deel van de krimp door de nadruktijd komt'],
          answer: 'Hoeveel de krimp gemiddeld verschilt tussen kort en lang',
          why: 'Het hoofdeffect is de gemiddelde krimp bij een lange nadruktijd min het gemiddelde bij een korte. Is het verschil groot, dan loont het om aan de nadruktijd te draaien. Of het effect van een andere instelling afhangt, is iets anders: een interactie.',
        },
      ],
      practice: [
        {
          q: 'Een engineer legt je uit hoe een proefopzet met instellingen van de pers werkt. Wat betekent elke term?',
          kind: 'match',
          pairs: [
            ['DOE', 'Meerdere instellingen tegelijk veranderen volgens een patroon'],
            ['Hoofdeffect', 'Gemiddeld resultaat hoog min gemiddeld resultaat laag'],
            ['Interactie', 'Het effect van de ene instelling hangt van een andere af'],
            ['Run', 'Eén combinatie van instellingen die je draait'],
          ],
          why: 'Je draait dus een aantal combinaties en vergelijkt de gemiddelden. Zo zie je wat één instelling doet, en ook of twee instellingen samen iets doen wat je los niet zag. Eén voor één veranderen laat dat laatste nooit zien.',
        },
        {
          q: 'Je wilt dat een pers slechte shots automatisch uitsorteert. Zet de stappen om de grenzen te bepalen in de goede volgorde.',
          kind: 'order',
          items: ['Een run kiezen waarvan je weet dat die goed was', 'De grenzen op de data van die run zetten', 'De eerste weken met die grenzen draaien', 'De grenzen bijstellen met wat je in die weken zag'],
          why: 'De grenzen moeten beschrijven hoe goede shots schommelen, dus je hebt eerst een goede run nodig. In een paar weken zie je welke alarmen loos zijn en welke shots erdoor glippen. Bijstellen zonder die ervaring is gokken.',
        },
      ],
      situation: {
        scene: 'In een maandelijkse managementreview zegt de plantmanager dat de inzakplekken op de kap van een klant dit jaar voor de derde keer “opgelost” zijn.\n\nElke keer zette de insteller de nadruk hoger, en elke keer kwam het probleem terug.',
        ask: 'Wat stel je voor?',
        model: 'Drie oplossingen in één jaar betekent dat we de oorzaak nooit gevonden hebben. Ik stel een kleine DOE voor op de drie instellingen die we verdenken, zodat we weten welke echt het inzakken bepaalt en hoe breed ons venster is.\n\nDaarna zetten we een holtedruksensor bij het dikke deel en bewaken we die, zodat een verlopend proces wordt uitgesorteerd voordat de klant het ziet. Wat kost een klacht ons nu, vergeleken met een sensor?',
        rubric: [
          'Noemt de herhaalde oplossing een teken van een onbekende oorzaak',
          'Stelt een DOE voor om de belangrijkste factor te bewijzen',
          'Voegt bewaking toe en zet de kosten af tegen klachten',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom een DOE en een holtedruksensor beter werken dan nog een ronde bijdraaien.',
      terms: [
        { term: 'DOE, design of experiments', def: 'Meerdere instellingen tegelijk veranderen volgens een vast patroon om hun effecten te leren.' },
        { term: 'Hoofdeffect', def: 'Het gemiddelde resultaat op de hoge waarde van een instelling min het gemiddelde op de lage.' },
        { term: 'Interactie', def: 'Als het effect van de ene instelling afhangt van de waarde van een andere.' },
        { term: 'Holtedruksensor', def: 'Een sensor in de matrijs die elk shot de druk van de kunststof in de holte meet.' },
        { term: 'Procesbewaking', def: 'Waarden van elk shot met grenzen vergelijken en shots daarbuiten uitsorteren.' },
      ],
    },
    {
      id: 'eng.moulding.setup',
      gist: 'Vijf groepen instellingen bepalen het product: temperaturen, inspuitsnelheid, omschakelpunt, nadruk en nadruktijd, en koeltijd; ze beïnvloeden elkaar, dus de instelkaart ligt vast.',
      film: 'eng.moulding.setup',
      figure: 'eng.moulding.window',
      title: 'De vijf instellingen',
      pre: [
        {
          q: 'Een pers spuit hete kunststof in een vorm en drukt daarna rustig na. Nu blijft hij te lang op volle snelheid duwen: de vorm raakt te vol en er komt een vliesje aan de rand. Welke instelling verander je?',
          options: ['De koeltijd: hoelang de vorm dicht blijft', 'Het omschakelpunt: waar het nadrukken begint', 'De inspuitsnelheid: hoe snel de vorm volloopt', 'De nadruktijd: hoelang de pers nadrukt'],
          answer: 'Het omschakelpunt: waar het nadrukken begint',
          why: 'Op het omschakelpunt stopt de pers met vullen en begint ze met nadrukken, om de krimp op te vangen. Te laat omschakelen geeft een overvolle vorm en een vliesje aan de rand (braam). De snelheid zegt hoe vlug ze vult, en de nadruktijd begint pas daarna.',
        },
      ],
      parts: [
        {
          id: 'groups',
          title: 'Vijf groepen instellingen',
          teach: [
            'Het scherm van een spuitgietmachine toont honderden waarden, maar vijf groepen instellingen bepalen het product: de temperaturen, de inspuitsnelheid, het omschakelpunt, de nadruk en nadruktijd, en de koeltijd. Bijna al het andere ondersteunt die vijf.\n\nDe insteller (setter), de technicus die de pers opbouwt en bijstelt, voert ze in vanaf de instelkaart: de goedgekeurde lijst instellingen voor één matrijs op één pers. Die kaart is het startpunt van elke run.',
          ],
          why: [
            'De rest van het scherm ondersteunt vijf instellingen die samen bepalen hoe de holte vult, nadrukt en afkoelt. Een vaste kaart legt die vijf vast voor één matrijs op één pers.',
          ],
          simpler: [
            'Denk aan een camera met veel knopjes. De foto hangt vooral af van sluitertijd, diafragma en gevoeligheid, en de andere knopjes ondersteunen die. Zo bepalen vijf groepen instellingen het product.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'temps',
          title: 'Smelt- en matrijstemperatuur',
          teach: [
            'Twee temperaturen tellen het meest. De smelttemperatuur is hoe heet de kunststof de cilinder (barrel) verlaat, ingesteld met verwarmingszones langs de cilinder; voor PP rond 230 °C. De matrijstemperatuur is hoe warm water het staal houdt, vaak 20 tot 80 °C.\n\nTe koud, en de kunststof stolt voordat de holte vol is. Te heet, en de kunststof breekt af, geeft sneller braam en moet langer koelen.',
          ],
          why: [
            'Kunststof vloeit alleen als die heet genoeg is, en zakt in sterkte als die te heet wordt. De matrijstemperatuur bepaalt hoe snel de kunststof stolt tegen het staal.',
          ],
          simpler: [
            'Denk aan karamel in een pannetje. Is het te koud, dan stolt het voordat je klaar bent met gieten. Is het te heet, dan brandt het aan. Zo zoekt de insteller de temperatuur waarbij kunststof goed vloeit.',
          ],
          ask: ['r4'],
        },
        {
          id: 'speed',
          title: 'Snelheid en omschakelpunt',
          teach: [
            'De inspuitsnelheid is hoe snel de schroef naar voren duwt terwijl hij de matrijs vult, ingesteld in millimeter per seconde. Een gewoon product vullen duurt zo’n één à twee seconden. Snel vullen houdt de kunststof heet, zodat hij verder vloeit; te snel geeft brandplekken of jetting.\n\nHet omschakelpunt is de schroefpositie waarop de machine stopt met vullen op snelheid en overschakelt op druk. Het staat zo dat het product op dat moment zo’n 95 tot 98 % vol is.',
          ],
          why: [
            'Snel vullen houdt de kunststof langer heet, dus de kunststof vloeit verder. Op het omschakelpunt is de holte bijna vol, zodat de nadruk alleen het laatste stukje hoeft aan te vullen.',
          ],
          simpler: [
            'Denk aan het vullen van een badkuip. Hoe harder de kraan, hoe sneller het bad vol is. Zodra het bijna vol is, draai je de kraan dicht en vul je rustig bij. Zo werkt het omschakelpunt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'hold',
          title: 'Nadruk en koeltijd',
          teach: [
            'Dan neemt de nadruk het over: de schroef blijft duwen om er kunststof bij te persen terwijl het product krimpt. De nadruktijd is hoe lang hij duwt, tot het aanspuitpunt, de smalle ingang van de holte, bevroren is en er niets meer bij kan.\n\nDaarna komt de koeltijd: de gesloten matrijs houdt het product vast tot het stijf genoeg is om uit te werpen. Dat is meestal de langste stap van de cyclus.',
          ],
          why: [
            'De kunststof krimpt tijdens het afkoelen. De nadruk perst er kunststof bij tot het aanspuitpunt bevriest, en pas daarna kan het product stijf genoeg worden in de koeltijd.',
          ],
          simpler: [
            'Denk aan een mal die je met gips vult. Terwijl het droogt en krimpt, giet je er steeds wat bij tot de gietopening dichtzit. Pas daarna wacht je tot het gips stijf is. Zo werken nadruk en koeltijd.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'faults',
          title: 'Fouten per instelling',
          teach: [
            'Elke instelling heeft typische fouten. Te laat omschakelen, en de holte wordt overvol gespoten en geeft braam. Te weinig nadruk of te korte nadruktijd, en dikke delen zakken in. Te korte koeltijd, en producten trekken krom.\n\nDaarom ligt de instelkaart vast: de instellingen beïnvloeden elkaar, en snel aan één ervan draaien verschuift de andere.',
          ],
          why: [
            'Elke instelling stuurt een ander deel van het proces. Wijkt er een af, dan verschuift de vulling, de druk of de krimp, en dat geeft een eigen fout.',
          ],
          simpler: [
            'Denk aan een douche met een warme en een koude kraan. Draai je aan de ene, dan verandert ook de temperatuur van de ander. Zo beïnvloeden instellingen elkaar, en daarom blijft de kaart vast.',
          ],
          ask: ['r1'],
        },
        {
          id: 'card',
          title: 'De instelkaart van een deksel',
          example: {
            kind: 'worked',
            text: 'De instelkaart voor een PP-deksel zegt: smelttemperatuur 230 °C, matrijstemperatuur 40 °C, inspuitsnelheid 80 mm/s, omschakelen op 12 mm, nadruk 400 bar gedurende 4 s, koeltijd 10 s.\n\nDe schroef begint op zijn doseerslag van 60 mm en beweegt naar voren. Op 12 mm schakelt hij over naar druk, dus hij legt 60 − 12 = 48 mm af op snelheid. Bij 80 mm/s duurt dat 48 / 80 = 0,6 s vullen.\n\nTel 4 s nadruk, 10 s koelen en zo’n 4 s openen, uitwerpen en sluiten erbij, en de cyclus is 0,6 + 4 + 10 + 4 = 18,6 s.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Omschakelen op twaalf millimeter, vier seconden nadruk op vierhonderd bar. Precies zoals op de kaart.”',
      recall: [
        {
          q: 'Een schroef duwt de gesmolten kunststof als een zuiger in de matrijs. Je zet de snelheid van dat duwen op de helft. De schroef moet nog even ver. Wat gebeurt er met de tijd die het vullen kost?',
          options: ['Die wordt de helft, want de snelheid is de helft', 'Die blijft gelijk, want de weg is even lang', 'Die verdubbelt, want de schroef doet langer over de weg', 'Die hangt af van hoe hard de pers daarna bijperst'],
          answer: 'Die verdubbelt, want de schroef doet langer over de weg',
          why: 'Zelfde afstand, halve snelheid, dus dubbele tijd. Dat is niet zonder gevaar: de kunststof koelt onderweg langer af en kan stollen voordat de matrijs vol is. Bijpersen begint pas als het vullen klaar is.',
        },
        {
          q: 'Een pers vult een vorm eerst snel met kunststof en gaat daarna rustig nadrukken. Nu komt er kunststof langs de rand naar buiten: de vorm was al vol, maar de pers duwde nog op volle snelheid. Wat stel je bij?',
          options: ['Hoe lang het product mag afkoelen', 'Hoe warm de vorm is', 'Wanneer de pers van vullen naar nadrukken gaat', 'Hoe lang de pers blijft nadrukken na het vullen'],
          answer: 'Wanneer de pers van vullen naar nadrukken gaat',
          why: 'Dat moment heet het omschakelpunt. Komt het te laat, dan blijft de pers op volle snelheid duwen terwijl de vorm al vol is. De kunststof kan dan alleen nog naar buiten, tussen de twee helften door. Dat vliesje heet braam.',
        },
        {
          q: 'Een insteller stopt de nadruk zodra het aanspuitpunt, de smalle ingang van de holte, dichtgevroren is. Waarom drukt hij niet nog langer door?',
          hint: 'Vraag je af wat nadruk eigenlijk doet, en wat daarvoor open moet zijn.',
          options: ['Het product zou dan te veel krimpen', 'De matrijs zou dan vanzelf opengaan', 'De kunststof zou dan in de cilinder verbranden', 'Er kan niets meer bij, dus het kost alleen tijd'],
          answer: 'Er kan niets meer bij, dus het kost alleen tijd',
          why: 'Is de ingang dicht, dan bereikt de druk het product niet meer. Langer drukken houdt de pers voor niets bezet en maakt elke cyclus langer. Stoppen vóór dat moment is wel riskant: dan loopt er kunststof terug.',
        },
        {
          q: 'Naast de pers ligt voor elke matrijs een instelkaart. Wat staat daarop?',
          hint: 'Het is een kaart die bij het instellen hoort. Wie leest hem, en wat wil die zeker weten voor hij start?',
          options: ['De orders die de pers deze week moet draaien', 'Hoe de spuitgietmachine bediend en onderhouden wordt', 'Welke fouten de matrijs tot nu toe heeft gegeven', 'De goedgekeurde instellingen voor die matrijs en pers'],
          answer: 'De goedgekeurde instellingen voor die matrijs en pers',
          why: 'Het is het afgesproken startpunt voor elke run van die matrijs. Herkenbaar op veel vloeren: elke dienst draait één knop een beetje, “want zo liep hij beter”. Na drie diensten heeft de pers drie recepten, en geen daarvan staat op de kaart.',
        },
        {
          q: 'Een pers spuit hete kunststof in een stalen vorm die te koud staat. Wat is de kans dat je aan de producten ziet?',
          options: ['Ze zijn niet helemaal vol: er ontbreekt een hoekje', 'Ze hebben bruine plekken van verbrande kunststof', 'Ze hebben een vliesje kunststof langs de rand', 'Ze blijven te lang zacht en trekken krom'],
          answer: 'Ze zijn niet helemaal vol: er ontbreekt een hoekje',
          why: 'Koud staal haalt de warmte snel weg. De kunststof wordt dan al hard tegen de wand, voordat ze het verste hoekje heeft bereikt. Een vliesje langs de rand krijg je juist eerder als de kunststof te makkelijk stroomt.',
        },
        {
          q: 'Een gespoten deksel heeft deuken boven de dikke delen: daar krimpt de kern nog als de buitenkant al hard is. Welke instelling bekijk je eerst?',
          options: ['Hoe hard en hoe lang de pers kunststof bijperst', 'Hoe snel de schroef de kunststof de holte in spuit', 'Hoe lang het deksel in de dichte matrijs afkoelt', 'Hoe hard de pers de matrijshelften dichthoudt'],
          answer: 'Hoe hard en hoe lang de pers kunststof bijperst',
          why: 'De deuk ontstaat doordat de krimp niet wordt aangevuld. Bijpersen, de nadruk, doet precies dat. Stopt die te vroeg of is hij te zwak, dan trekt de kern de buitenkant naar binnen. Langer koelen vult niets aan.',
        },
      ],
      practice: [
        {
          q: 'Een insteller laat je vier instellingen van een spuitgietpers zien. Wat regelt elke instelling?',
          kind: 'match',
          pairs: [
            ['Smelttemperatuur', 'Hoe heet de kunststof de matrijs in gaat'],
            ['Matrijstemperatuur', 'Hoe warm het staal om het product heen is'],
            ['Omschakelpunt', 'Wanneer de pers stopt met snel vullen en gaat bijpersen'],
            ['Nadruktijd', 'Hoe lang de pers blijft bijpersen'],
          ],
          why: 'Te koude kunststof of koud staal en de matrijs raakt niet vol. Schakelt de pers te laat om, dan loopt er kunststof langs de rand naar buiten. Perst hij te kort bij, dan krijgt het product deukjes. Daarom kijk je bij een fout eerst welke van de vier erbij past.',
        },
        {
          q: 'Een spuitgietpers maakt een product. Zet de stappen van het vullen van de matrijs tot het afkoelen in de goede volgorde.',
          kind: 'order',
          items: ['De holte snel bijna vol spuiten', 'Overschakelen van spuiten naar rustig bijpersen', 'Bijpersen tot de ingang van de holte dichtvriest', 'Het gevulde product in de dichte matrijs laten afkoelen'],
          why: 'Snel vullen moet eerst, anders stolt de kunststof onderweg. Is de holte bijna vol, dan zou doorspuiten de matrijs opendrukken, dus schakel je over. Bijpersen vult de krimp aan zolang de ingang open is. Daarna rest alleen nog koelen.',
        },
      ],
      situation: {
        scene: 'Tijdens een gemba walk wijst de productiemanager naar een persscherm vol waarden.\n\n“Onze instellers zeggen dat alleen zij dit snappen. Welke van deze getallen doen er echt toe?”',
        ask: 'Wat antwoord je?',
        model: 'De meeste waarden ondersteunen vijf groepen: de smelt- en matrijstemperatuur, de inspuitsnelheid, het omschakelpunt, de nadruk en nadruktijd, en de koeltijd. Die bepalen het product.\n\nIs er per matrijs een instelkaart met die vijf erop, en draaien de persen er ook echt op? Als de waarden op het scherm afwijken van de kaart, is dat het eerste waar ik naar zou kijken.',
        rubric: [
          'Noemt de vijf groepen instellingen',
          'Vraagt naar een goedgekeurde instelkaart per matrijs',
          'Checkt of de pers op de kaart draait',
        ],
      },
      sayIt: 'Leg een nieuwe planner in 60 seconden uit welke vijf instellingen een spuitgietproduct bepalen.',
      terms: [
        { term: 'Instelkaart', def: 'De goedgekeurde lijst instellingen voor één matrijs op één pers.' },
        { term: 'Smelttemperatuur', def: 'Hoe heet de kunststof is als hij de cilinder verlaat.' },
        { term: 'Inspuitsnelheid', def: 'Hoe snel de schroef naar voren duwt terwijl hij de matrijs vult, in mm/s.' },
        { term: 'Omschakelpunt', def: 'De schroefpositie waarop de machine overschakelt van vullen op snelheid naar nadruk.' },
        { term: 'Nadruktijd', def: 'Hoe lang de nadruk aanhoudt, idealiter tot het aanspuitpunt bevroren is.' },
      ],
    },
    {
      id: 'eng.moulding.process',
      gist: 'Het procesvenster is het bereik waarin elk product goed is; stel in het midden in en zoek eerst wat er veranderd is.',
      figure: 'eng.moulding.window',
      title: 'Het procesvenster',
      pre: [
        {
          q: 'Een pers vult de matrijs snel, en schakelt dan om naar rustig bijpersen. Hoe vol is de matrijs op dat moment, als het proces goed is ingesteld?',
          options: ['De matrijs is half vol, zodat de lucht nog weg kan', 'De matrijs is vol, zodat er niets meer bij hoeft', 'De matrijs is bijna vol, voor zo’n 95 tot 98%', 'Dat wisselt, want de pers schakelt om na een vaste tijd'],
          answer: 'De matrijs is bijna vol, voor zo’n 95 tot 98%',
          why: 'Duwt de pers op snelheid door tot de matrijs vol is, dan schiet de druk omhoog en loopt er kunststof langs de rand. Stopt ze te vroeg, dan stolt de kunststof voor het eind. Het laatste stukje vult ze daarom met een rustige druk.',
        },
      ],
      parts: [
        {
          id: 'card',
          title: 'Vijf instellingen en de stuwdruk',
          teach: [
            'De instelkaart bevat zo’n tien instellingen. Vijf bepalen het product: de temperaturen, de inspuitsnelheid, het omschakelpunt (wanneer vullen stopt en nadruk begint), nadruk en nadruktijd, en de koeltijd. Eén telt nog mee voor de smelt: stuwdruk, de weerstand waartegen de schroef draait tijdens het doseren, waardoor de smelt beter mengt.\n\nDit niveau gaat over hoe ver elke instelling mag bewegen voordat de producten slecht worden.',
          ],
          why: [
            'Naast de vijf instellingen die het product bepalen, bepaalt de stuwdruk hoe goed de smelt mengt. Een hogere stuwdruk geeft meer weerstand en dus meer mengwerk tijdens het doseren.',
          ],
          simpler: [
            'Denk aan een checklist van een piloot. Een paar punten bepalen de vlucht, en de andere punten ondersteunen die. Zo bepalen vijf instellingen het product, en komt de stuwdruk daar nog bij voor de smelt.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'window',
          title: 'Het procesvenster',
          teach: [
            'Het procesvenster is het bereik van instellingen waarbinnen elk product goed is, bijvoorbeeld smelttemperatuur 220 tot 250 °C samen met een nadruktijd van 4 tot 7 seconden. Een breed venster is robuust: materiaalpartijen en de temperatuur in de hal schommelen, en de producten blijven goed. Een smal venster betekent dat kleine schommelingen al afkeur geven.\n\nEngineers discussiëren waar je moet zitten: midden in het venster, niet op de rand waar de producten toevallig het eerst goed waren.',
          ],
          why: [
            'Binnen het venster blijft het product goed bij schommelingen. Aan de rand maakt een kleine verandering van materiaal of temperatuur het product al slecht.',
          ],
          simpler: [
            'Denk aan het rijden over een brug. Rij je in het midden van de rijbaan, dan geeft een windvlaag niets. Rij je langs de rand, dan wel. Zo zit het venster: blijf liever in het midden.',
          ],
          pictures: [
            { id: 'eng.moulding.process.window', alt: 'Tabel: een breed procesvenster is robuust, een smal venster geeft afkeur bij kleine schommelingen.' },
          ],
          ask: ['r1'],
        },
        {
          id: 'scientific',
          title: 'Scientific moulding: vullen en nadrukken los',
          teach: [
            'Scientific moulding, ook decoupled moulding, knipt vullen en nadrukken los: vul zo’n 95 tot 98% van het product op snelheid, en schakel dan om naar druk om het laatste stukje na te persen.\n\nDe engineer vindt de instellingen met korte studies: een viscositeitscurve, hoe stroperig de smelt is bij elke snelheid, om de inspuitsnelheid te kiezen; een gate-freeze-studie, producten wegen bij steeds langere nadruktijd tot het gewicht niet meer stijgt, voor de nadruktijd. Het resultaat is een instelkaart: de goedgekeurde lijst instellingen voor die matrijs, elk onderbouwd met data.',
          ],
          why: [
            'Op snelheid vul je de holte bijna vol, op druk vul je de krimp aan. Zo hangt het eindgewicht van de druk af en niet van kleine verschillen in snelheid of viscositeit.',
          ],
          simpler: [
            'Denk aan het tappen van een glas bier. Eerst vul je snel bijna tot de rand, en dan vul je rustig bij tot het precies vol is. Zo vult scientific moulding op snelheid en perst de nadruk de rest erbij.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'tweak',
          title: 'Waarom even bijdraaien riskant is',
          teach: [
            '“Even bijdraaien” is riskant. Instellingen beïnvloeden elkaar: een hogere temperatuur maakt de smelt dunner, dat verandert het vullen, dat verandert de druk.\n\nElke dienst die een paar waarden aanpast, duwt het proces ergens anders heen, en niemand weet meer welke instelling wat oplost. Na een maand heeft een matrijs drie versies van “de goede instellingen”, elk verdedigd door een eigen dienst.',
          ],
          why: [
            'Elke instelling beïnvloedt de andere: temperatuur verandert de viscositeit, en dat verandert het vullen en de druk. Wie één waarde draait, verschuift dus meer dan je ziet.',
          ],
          simpler: [
            'Denk aan het stemmen van een gitaar. Draai je aan één snaar, dan verandert de spanning op de andere ook. Zo beïnvloeden instellingen elkaar, en daarom is even bijdraaien riskant.',
          ],
          ask: ['r2'],
        },
        {
          id: 'cause',
          title: 'De oorzaak voor het bijdraaien',
          teach: [
            'Goede bedrijven zetten de goedgekeurde instellingen vast, loggen elke wijziging met een reden, en vragen eerst “wat is er veranderd?” voordat ze bijstellen.\n\nMoeten operators blijven bijdraaien, dan zit de oorzaak eerder: nat materiaal, een verstopt koelkanaal, of een versleten terugslagring, het ventielringetje op de schroefpunt dat voorkomt dat smelt terugstroomt. Een aanwijzing is het restkussen: de paar millimeter smelt die na het inspuiten vóór de schroef overblijft. Springt het restkussen heen en weer, dan lekt de terugslagring.',
          ],
          why: [
            'Een operator die steeds moet bijdraaien, compenseert iets wat verandert. Zoek daarom de bron: nat materiaal, een verstopt koelkanaal of een lekkende terugslagring.',
          ],
          simpler: [
            'Denk aan een wasbak die blijft overlopen omdat de afvoer verstopt zit. Je kunt de kraan steeds iets dichtdraaien, maar de oorzaak is de afvoer. Zo zoek je de bron van het bijdraaien.',
          ],
          pictures: [
            { id: 'eng.moulding.process.cushion', alt: 'Twee stappen: het restkussen springt heen en weer, dus de terugslagring lekt.' },
          ],
          ask: ['r3'],
        },
        {
          id: 'lens',
          title: 'Een PC-lens met 14 wijzigingen',
          example: {
            kind: 'worked',
            text: 'Een matrijs voor een PC-lens geeft 3% afkeur. De engineer vindt in het log 14 wijzigingen in 6 weken, van vier mensen. Ze zet alles terug naar de goedgekeurde instelkaart, draait 30 shots en legt elk shot vast.\n\nHet omschakelpunt verloopt omdat de terugslagring op de schroef lekt: het restkussen schommelt van 2 tot 8 mm. Na vervanging van de terugslagring draaien de oorspronkelijke instellingen op 0,4% afkeur. De oplossing was een onderdeel van €300, niet die 14 aanpassingen.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Ga het niet met instellingen najagen. Als het kussen zo heen en weer springt, is de terugslagring op.”',
      recall: [
        {
          q: 'Een matrijs is snel bijna vol gespoten. Daarna blijft de pers nog een paar seconden rustig op de kunststof drukken. Dat heet nadruk. Waar is dat voor?',
          options: ['Zo koelt het product in de matrijs sneller af', 'Zo gaat de matrijs na het koelen makkelijker open', 'Zo wordt de kunststof in de matrijs weer heter', 'Zo komt er kunststof bij terwijl het product krimpt'],
          answer: 'Zo komt er kunststof bij terwijl het product krimpt',
          why: 'Kunststof wordt kleiner als ze afkoelt. Zonder nadruk mist er dan materiaal en krijg je deukjes of een te klein product. Het werkt tot de smalle ingang van de matrijs hard is: dan kan er niets meer bij.',
        },
        {
          q: 'Een insteller zegt over een product: “Dit draait lekker, het heeft een breed procesvenster.” Wat bedoelt hij?',
          hint: 'Denk aan een raam: hoe breder, hoe meer speling. Speling waarvoor?',
          options: ['Je kunt op het scherm goed zien hoe het proces loopt', 'Er gaan veel producten tegelijk in de vorm', 'Het product is goed zolang niemand aan de instellingen komt', 'Het product blijft goed, ook als de instellingen wat schommelen'],
          answer: 'Het product blijft goed, ook als de instellingen wat schommelen',
          why: 'Het procesvenster is het gebied van instellingen waarbinnen de producten goed zijn. Is dat gebied breed, dan maakt een iets warmere dag of een andere partij niet uit. Is het smal, dan geeft dezelfde schommeling al afkeur.',
        },
        {
          q: 'Als een product niet goed is, draait een operator even aan een instelling. Waarom is dat riskant?',
          options: ['Instellingen beïnvloeden elkaar, en bijdraaien verstopt de oorzaak', 'Operators mogen niet aan de machine komen', 'De garantie op de machine vervalt door bijdraaien', 'Kleine bijstellingen hebben geen merkbare invloed op het product zelf'],
          answer: 'Instellingen beïnvloeden elkaar, en bijdraaien verstopt de oorzaak',
          why: 'Zet je de matrijs warmer tegen een deukje, dan moet het product langer koelen en wordt ook de maat anders. Zo los je één fout op en maak je de volgende. Intussen is een verstopt kanaal of nat materiaal nog steeds niet gevonden.',
        },
        {
          q: 'Een operator moet steeds instellingen bijstellen om goede producten te maken. Waar kijkt een goede engineer eerst?',
          options: ['Naar de opleiding van de operator zelf', 'Naar wat er eerder is veranderd in het proces', 'Naar een grotere machine voor het product', 'Naar de tolerantie voor goede producten op de tekening'],
          answer: 'Naar wat er eerder is veranderd in het proces',
          why: 'Een proces dat eerst vanzelf goed liep en nu niet meer, is ergens veranderd: een andere partij, een verstopt kanaal, een versleten onderdeel. Vind je dat, dan hoeft er niemand meer bij te stellen. De operator vangt het probleem op, hij veroorzaakt het niet.',
        },
        {
          q: 'De schroef draait en verzamelt gesmolten kunststof voor het volgende product. De kleur mengt nog niet goed: je ziet strepen. Welke instelling helpt daartegen?',
          options: ['De matrijs langer dichthouden, zodat het product koelt', 'De pers eerder laten omschakelen van vullen naar bijpersen', 'De schroef tegen meer weerstand in laten werken', 'De matrijs met meer kracht dichthouden'],
          answer: 'De schroef tegen meer weerstand in laten werken',
          why: 'Met meer weerstand schuift de schroef langzamer naar achteren en kneedt hij de kunststof langer. Dat heet stuwdruk. Overdrijf het niet: de kunststof wordt er heter van en glasvezels breken. De andere drie gaan over de matrijs, niet over de schroef.',
        },
        {
          q: 'Een matrijs geeft slechte producten, en vier mensen hebben samen veertien instellingen veranderd. Waarom zet de engineer eerst alles terug naar de goedgekeurde instelkaart?',
          options: ['Dan is er een bekend punt om vanuit te zoeken', 'Dan is de matrijs vanzelf weer goed ingesteld', 'Dan hoeft er niets meer gelogd te worden bij de pers', 'Dan kan de operator weer verder bijdraaien'],
          answer: 'Dan is er een bekend punt om vanuit te zoeken',
          why: 'Veertien wijzigingen door vier mensen maken de oorzaak onzichtbaar. Eerst terug naar een bekend punt, dan pas zoeken wat afwijkt.',
        },
      ],
      practice: [
        {
          q: 'Een matrijs geeft goede producten zolang de temperatuur en de druk binnen bepaalde grenzen blijven. Dat gebied heet het procesvenster. Wat hoort bij elke situatie?',
          kind: 'match',
          pairs: [
            ['Breed venster', 'Een warme dag of een andere partij maakt weinig uit'],
            ['Smal venster', 'Een kleine schommeling geeft al afkeur'],
            ['Midden van het venster', 'De veiligste plek om de pers in te stellen'],
            ['Rand van het venster', 'Nu nog goed, maar één duwtje en het gaat mis'],
          ],
          why: 'Zie het als een weg: op een brede weg mag je best wat slingeren, op een smalle lig je zo in de berm. Rijd dus in het midden. Wie stopt bij de eerste instelling die een goed product geeft, staat vaak net aan de rand.',
        },
        {
          q: 'Een matrijs geeft alleen goede producten als operators steeds aan de instellingen draaien. Er verandert dus telkens iets in het proces. Wat kan daarachter zitten? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een nieuwe operator', 'Korrels die de ene keer natter zijn dan de andere', 'Een koelkanaal dat langzaam dichtslibt', 'Een versleten ring op de schroef, die soms kunststof teruglaat', 'Een matrijs met een nieuwe kleur'],
          answers: ['Korrels die de ene keer natter zijn dan de andere', 'Een koelkanaal dat langzaam dichtslibt', 'Een versleten ring op de schroef, die soms kunststof teruglaat'],
          why: 'Vocht verandert hoe makkelijk de kunststof vloeit, een verstopt kanaal laat de matrijs warmer worden, en een lekkende ring geeft de ene keer minder kunststof dan de andere. Bijdraaien verbergt dat even. Een operator of een kleur maakt een goed proces niet onrustig.',
        },
      ],
      situation: {
        scene: 'Je begeleidt een afkeurreductieproject bij een spuitgieter. Elke dienst heeft zijn eigen “beste” instellingen voor dezelfde matrijs.\n\nDe nachtdienst zegt dat die van hen beter zijn.',
        ask: 'Wat stel je voor?',
        model: 'Laten we per matrijs één goedgekeurde instelkaart afspreken, gemaakt door de procesengineer met een korte studie, en die vastzetten. Elke wijziging daarna wordt gelogd met een reden.\n\nDan hoeven we niet te discussiëren wiens instellingen het best zijn, maar kijken we naar het log: moet een dienst bijstellen, dan is er eerder in het proces iets instabiel, zoals het materiaal, de koeling of de terugslagring, en dat lossen we op.',
        rubric: [
          'Stelt één vastgelegde, goedgekeurde instelling per matrijs voor',
          'Introduceert een wijzigingslog met redenen',
          'Maakt van het conflict tussen diensten een zoektocht naar de instabiele input',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom operators niet vrij aan spuitgietinstellingen moeten draaien.',
      terms: [
        { term: 'Procesvenster', def: 'Het bereik van instellingen waarbinnen alle producten goed zijn.' },
        { term: 'Stuwdruk', def: 'De weerstand waartegen de schroef draait tijdens het doseren; mengt de smelt.' },
        { term: 'Scientific moulding', def: 'Het proces instellen met gemeten studies in plaats van proberen.' },
        { term: 'Terugslagring', def: 'Een ventielringetje op de schroefpunt dat voorkomt dat smelt tijdens het inspuiten terugstroomt.' },
        { term: 'Restkussen', def: 'De paar millimeter kunststof die aan het eind van het inspuiten vóór de schroef overblijft.' },
      ],
    },
    {
      id: 'eng.moulding.scientific',
      gist: 'Scientific moulding onderbouwt instellingen met studies; de drie kernstudies zijn een viscositeitscurve voor de snelheid, een drukvalstudie voor de drukreserve, een gate-freeze-studie voor de nadruktijd.',
      figure: 'eng.moulding.window',
      title: 'Scientific moulding: drie studies',
      pre: [
        {
          q: 'Na het vullen blijft de pers een tijd kunststof bijpersen. In een proef maak je die tijd steeds langer en weeg je de producten. Vanaf 5 seconden worden ze niet meer zwaarder. Hoe komt dat?',
          options: ['De matrijs is te koud geworden om nog te vullen', 'De ingang van de holte is dan dichtgevroren', 'De schroef is door het lange drukken versleten', 'De cilinder heeft dan geen kunststof meer over'],
          answer: 'De ingang van de holte is dan dichtgevroren',
          why: 'De smalle ingang, het aanspuitpunt, stolt eerder dan het product zelf. Daarna kan er niets meer bij, hoe lang je ook drukt. Zo vind je de kortste tijd die genoeg is.',
        },
      ],
      parts: [
        {
          id: 'order',
          title: 'Studies in vaste volgorde',
          teach: [
            'Scientific moulding, het proces instellen met gemeten studies in plaats van proberen, volgt een vaste volgorde als een nieuwe matrijs start of naar een andere pers gaat. De drie kernstudies: een viscositeitscurve voor de inspuitsnelheid, een drukvalstudie voor de drukreserve, en een gate-freeze-studie voor de nadruktijd.\n\nHet gaat niet om de studies zelf. Elke instelling op de kaart krijgt een reden op papier, zodat een andere engineer of een andere pers hem kan herhalen.',
          ],
          why: [
            'Een reden op papier maakt een instelling herhaalbaar. Een andere engineer of een andere pers kan dan dezelfde studie opnieuw doen.',
          ],
          simpler: [
            'Denk aan het receptenschrift van een kok, met bij elke aanpassing de reden erbij. Zo kan iemand anders het gerecht na maken. Zo krijgt elke instelling op de kaart ook een reden op papier.',
          ],
          pictures: [
            { id: 'eng.moulding.scientific.studies', alt: 'Tabel van de drie kernstudies en wat elke studie instelt.' },
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'viscosity',
          title: 'De viscositeitscurve',
          model: { id: 'eng.moulding.scientific.viscosity', after: 0 },
          teach: [
            'Voor de viscositeitscurve spuit de engineer producten zonder nadruk, zo’n 95 % vol, op 10 tot 12 snelheden, en noteert ze vultijd en piek van de hydraulische druk.\n\nRelatieve viscositeit = piekdruk × drukverhouding × vultijd. De drukverhouding rekent de hydraulische druk op het scherm om naar de kunststofdruk aan de schroefpunt; vaak zo’n 10, en 1 als het scherm al de kunststofdruk toont. Bij lage snelheden daalt de viscositeit steil, daarna loopt de curve vlak. Ze kiest een snelheid op het vlakke deel, waar materiaalschommelingen het vullen nauwelijks veranderen.',
          ],
          why: [
            'De smelt wordt dunner naarmate de snelheid stijgt, tot het effect uitvlakt. Op het vlakke deel verandert een kleine schommeling in het materiaal het vullen nauwelijks.',
          ],
          simpler: [
            'Denk aan ketchup die je uit een fles klopt. Eerst gaat het traag, dan loopt het ineens vlot, daarna maakt harder kloppen weinig uit. Zo wordt een smelt dunner met de snelheid tot de curve vlak wordt.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'pressure',
          title: 'De drukvalstudie',
          model: { id: 'eng.moulding.scientific.pressure', after: 0 },
          teach: [
            'De drukvalstudie meet hoeveel druk elk deel kost: spuitmond, verdeelkanaal (runner), aanspuitpunt en product, met short shots die op elk punt stoppen. Komt de benodigde druk dicht bij het maximum van de pers, dan is het proces drukbegrensd: de pers kan de ingestelde snelheid niet halen, en elke verandering in het materiaal geeft short shots.\n\nEen gangbare regel (Kulkarni): de benodigde druk blijft onder zo’n 80 % van de beschikbare druk.',
          ],
          why: [
            'Elk deel van de vloeiweg kost druk, en de pers heeft een maximum. Zit het proces dichtbij dat maximum, dan heeft het geen reserve voor een iets stroperiger partij.',
          ],
          simpler: [
            'Denk aan een brandweerpomp die al op het maximum draait. Komt er een bocht of een knik bij, dan haalt de straal de bedoelde afstand niet meer. Zo heeft een proces zonder drukreserve geen speling.',
          ],
          ask: ['r1'],
        },
        {
          id: 'gate',
          title: 'De gate-freeze-studie',
          model: { id: 'eng.moulding.scientific.gate', after: 0 },
          teach: [
            'Voor de gate-freeze-studie houdt de engineer de nadruk vast en verlengt ze de nadruktijd in stappen van bijvoorbeeld één seconde, terwijl ze de producten per holte weegt. Het gewicht stijgt, en loopt dan vlak: vanaf dat punt is het aanspuitpunt bevroren.\n\nZe zet de nadruktijd er iets boven, vaak een halve tot een hele seconde. Dan een vensterstudie rond nadruk en smelttemperatuur, en tot slot de koeltijd inkorten tot de maten gaan verschuiven.',
          ],
          why: [
            'Zolang het aanspuitpunt open is, perst de nadruk er kunststof bij en stijgt het gewicht. Zodra het bevriest, kan er niets meer bij en loopt het gewicht vlak.',
          ],
          simpler: [
            'Denk aan bladeren die langzaam de hals van een trechter verstoppen terwijl je er water doorgiet. Na elke pauze weeg je wat er in de kan eronder zit. Zodra het gewicht niet meer stijgt, is de hals dicht.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'curve',
          title: 'Een snelheid kiezen',
          example: {
            kind: 'faded',
            text: 'Neem een drukverhouding van 10 aan en een pers die 2.000 bar kunststofdruk kan leveren. Bij 40 mm/s is de vultijd 1,60 s bij een piek van 80 bar hydraulisch: relatieve viscositeit 80 × 10 × 1,60 = 1.280 bar·s. Bij 80 mm/s: 0,80 s bij 110 bar, dus 880 bar·s. Bij 120 mm/s: 0,55 s bij 150 bar, dus 825 bar·s.\n\nVan 40 naar 80 mm/s daalt de viscositeit 31 %, van 80 naar 120 mm/s maar 6 %. Bij 150 bar hydraulisch ziet de kunststof 150 × 10 = 1.500 bar, dat is 75 % van de 2.000 bar.',
            ask: 'Welke snelheid kies je, en hoe zit het met de drukreserve?',
            reveal: 'Boven 80 mm/s is de curve vlak, dus zo’n 100 mm/s zit veilig op het vlakke deel. Bij 120 mm/s is 1.500 / 2.000 = 75 % onder de 80 %-regel, dus er is genoeg drukreserve.',
          },
          pictures: [
            { id: 'eng.moulding.scientific.viscosity', alt: 'Tabel van de relatieve viscositeit bij 40, 80 en 120 millimeter per seconde.' },
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “We zitten op het vlakke stuk van de curve op negentig millimeter per seconde, en de gate bevriest op drie seconden, dus we drukken drieënhalf na.”',
      recall: [
        { q: 'Hoe stroperiger de kunststof, hoe meer moeite het kost om de matrijs te vullen. Een engineer spuit met verschillende snelheden en wil weten hoe stroperig de kunststof steeds is. Welke twee dingen leest ze af?',
          options: ['Hoe zwaar het product is en hoe het oppervlak eruitziet', 'Hoe lang het product koelt en hoe warm het eruit komt', 'Hoe warm de matrijs is en hoe hard hij wordt dichtgehouden', 'Hoe hard de pers moet duwen en hoe lang vullen duurt'],
          answer: 'Hoe hard de pers moet duwen en hoe lang vullen duurt',
          why: 'Denk aan honing uit een knijpfles: je merkt aan het knijpen en aan de tijd hoe dik hij is. Druk maal tijd geeft een getal voor de stroperigheid. Bij hogere snelheid wordt kunststof dunner, tot dat bijna niet meer verandert.',
        },
        {
          q: 'Om de holtes te vullen heeft een proces bijna alle druk nodig die de pers kan geven. Wat kan er dan gebeuren?',
          options: ['De viscositeit van de smelt daalt door de hoge druk', 'De pers kan juist sneller sluiten door de hoge druk', 'Het product krijgt minder braam door de lagere druk', 'Een stroperiger partij vult de holte niet meer'],
          answer: 'Een stroperiger partij vult de holte niet meer',
          why: 'Zonder drukreserve krijg je bij een iets stroperiger partij short shots: onvolle producten. Zo’n proces heet drukbegrensd.',
        },
        {
          lintOk: 'Adding time to be safe is the common habit the gate freeze study is meant to end.', q: 'Nadruk perst kunststof bij in de matrijs, tot de ingang dichtvriest. Je maakt de nadruktijd steeds langer en weegt het product: 20,10 g bij 1 s, 20,35 g bij 2 s, en 20,49 g bij 3, 4 en 5 s. Welke nadruktijd stel je in?',
          options: ['Zo’n 1 s: daar begint het gewicht te stijgen', 'Zo’n 2 s: het gewicht stijgt daar nog door', 'Zo’n 3,5 tot 4 s: net na het laatste stijgen', 'Zo’n 8 s: voor de zekerheid ruim erboven'],
          answer: 'Zo’n 3,5 tot 4 s: net na het laatste stijgen',
          why: 'Vanaf 3 seconden wordt het product niet zwaarder: de ingang is dicht en er kan niets meer bij. Een kleine marge vangt schommelingen op. Bij 2 seconden mist het product nog kunststof, en 8 seconden maakt de cyclus langer zonder dat het iets oplevert.',
        },
        {
          q: 'Je meet hoe stroperig de smelt is bij allerlei inspuitsnelheden. Bij hoge snelheden verandert dat bijna niet meer: de lijn loopt daar vlak. Waarom kies je een snelheid in dat vlakke deel?',
          options: ['Dat is de hoogste snelheid die de pers aankan', 'Daar doen kleine materiaalschommelingen weinig', 'Het bespaart energie in de hydrauliek van de pers', 'Dan is er geen nadruk meer nodig voor het product'],
          answer: 'Daar doen kleine materiaalschommelingen weinig',
          why: 'Is de volgende partij iets stroperiger of schommelt de snelheid een beetje, dan verandert er in het vlakke deel bijna niets. In het steile deel geeft dezelfde schommeling een holte die ineens anders vult.',
        },
        {
          q: 'Op de instelkaart van een matrijs staat niet alleen hoe lang de koeltijd is, maar ook met welke proef die is gevonden. Over een jaar wil iemand de koeltijd inkorten. Wat heeft hij aan die uitleg?',
          options: ['Hij kan de proef overdoen en zien of korter echt kan', 'Hij hoeft de producten daarna niet meer te meten', 'Hij kan de koeltijd korter zetten zonder een proef', 'Hij kan zien of de pers sneller kan sluiten'],
          answer: 'Hij kan de proef overdoen en zien of korter echt kan',
          why: 'Met de proef erbij is de instelling te controleren: hij weet waar de grens lag en hoe die is gemeten. Staat er alleen een getal, dan durft niemand het te veranderen of verandert iemand het op de gok.',
        },
        {
          q: 'Om een matrijs op de gekozen snelheid te vullen, is 95% nodig van de druk die de pers kan leveren. Er is dus bijna geen reserve. Wat is de verstandige stap?',
          options: ['Zoek waar onderweg de meeste druk verloren gaat en maak dat stuk ruimer', 'Laat het zo, want de producten van vandaag zijn nog goed gevuld', 'Verhoog de inspuitsnelheid, zodat er minder druk nodig is', 'Zet de matrijs iets koeler, zodat de kunststof makkelijker vloeit'],
          answer: 'Zoek waar onderweg de meeste druk verloren gaat en maak dat stuk ruimer',
          why: 'Een iets stroperiger partij heeft meer druk nodig dan de pers dan nog kan geven, en dan raakt de holte niet vol. Een ruimer kanaal of een ruimere ingang spaart druk. Sneller spuiten vraagt juist meer druk, en in een koudere matrijs stolt de kunststof eerder.',
        },
      ],
      practice: [
        {
          q: 'Je stelt een nieuwe spuitgietmatrijs in met proeven. Nadrukken is kunststof blijven bijpersen terwijl het product krimpt. Zet de proeven in de goede volgorde.',
          kind: 'order',
          items: ['Zoek een inspuitsnelheid waarbij de kunststof gelijkmatig vloeit', 'Kijk of de pers bij die snelheid druk overhoudt', 'Vul op die snelheid en zoek tot wanneer nadrukken gewicht toevoegt', 'Verkort met die nadruktijd de koeltijd tot de maten gaan schuiven'],
          why: 'De druk die je nodig hebt, hangt af van de snelheid, dus die kies je eerst. Pas als de holte stabiel vult, zegt het gewicht iets over de nadruktijd. De koeltijd komt als laatste: een andere nadruk verandert de maten waarop je die beoordeelt.',
        },
        {
          q: 'Een engineer stelt een nieuwe matrijs in met proeven in plaats van op gevoel. Wat komt ze met elke proef of regel te weten?',
          kind: 'match',
          pairs: [
            ['Bij steeds hogere snelheid vullen', 'Bij welke snelheid de kunststof gelijkmatig vloeit'],
            ['De druk meten op vier plekken onderweg', 'Waar in de matrijs de meeste druk verloren gaat'],
            ['Steeds langer bijpersen en het product wegen', 'Wanneer de ingang van de holte dicht is'],
            ['Hooguit 80% van de druk gebruiken', 'Dat er reserve is voor een stroperige partij'],
          ],
          why: 'Wordt het product niet meer zwaarder, dan is de ingang dichtgevroren en heeft langer persen geen zin. De proeven heten viscositeitscurve, drukvalstudie en gate-freeze-studie. De laatste is een regel: wie alle druk gebruikt, heeft niets over voor een slechte dag.',
        },
      ],
      situation: {
        scene: 'Een matrijs is naar een nieuwere pers verhuisd. De oude instelkaart geeft om en om short shots en braam, en de instellers zijn al twee dagen aan het bijdraaien.\n\nDe procesengineer is op vakantie.',
        ask: 'Wat stel je voor?',
        model: 'De oude getallen overnemen werkt niet, want een andere pers heeft een andere schroef en een andere drukverhouding. Kunnen we, in plaats van verder bij te draaien, de drie studies op de nieuwe pers overdoen: een viscositeitscurve voor de snelheid, een drukcheck om te zien dat we niet drukbegrensd zijn, en een gate-freeze-studie voor de nadruktijd?\n\nDat is zo’n halve dag, en daarna hebben we een instelkaart met een reden voor elk getal.',
        rubric: [
          'Legt uit waarom instellingen niet één op één naar een andere pers gaan',
          'Noemt de viscositeitscurve, de drukvalstudie en de gate-freeze-studie',
          'Zet een halve dag studies af tegen dagen bijdraaien',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit wat scientific moulding is en waarom het tijd scheelt.',
      terms: [
        { term: 'Viscositeitscurve', def: 'Een grafiek van de relatieve viscositeit tegen de inspuitsnelheid, om een robuuste snelheid te kiezen.' },
        { term: 'Drukverhouding', def: 'De factor tussen de hydraulische druk op het scherm en de kunststofdruk aan de schroefpunt.' },
        { term: 'Drukvalstudie', def: 'Een meting van hoeveel druk elk deel van de vloeiweg kost.' },
        { term: 'Drukbegrensd', def: 'Een proces dat bijna alle druk van de pers nodig heeft, zodat het de ingestelde snelheid niet haalt.' },
        { term: 'Gate-freeze-studie', def: 'Producten wegen bij steeds langere nadruktijd om te vinden wanneer het aanspuitpunt bevriest.' },
      ],
    },
    {
      id: 'eng.moulding.validation',
      gist: 'Validatie bewijst met vastgelegd bewijs dat een proces steeds goede producten maakt: IQ, OQ en PQ vooraf, daarna bewaking en hervalidatie bij wijzigingen.',
      figure: 'eng.moulding.window',
      title: 'Een proces valideren en bewaken',
      pre: [
        {
          q: 'Een fabriek spuit onderdelen voor medische hulpmiddelen. Achteraf is niet alles aan zo’n onderdeel te controleren. Daarom vraagt de klant naar de IQ, OQ en PQ. Waar vraagt hij naar?',
          hint: 'Elke Q staat voor qualification. Waar zouden de I, de O en de P voor kunnen staan?',
          options: ['Drie keuringen die laten zien dat de kunststof goed is', 'Drie klassen die laten zien hoelang de matrijs meegaat', 'Drie stappen die laten zien dat het proces goed blijft', 'Drie metingen die laten zien dat het onderdeel goed is'],
          answer: 'Drie stappen die laten zien dat het proces goed blijft',
          why: 'IQ bewijst dat de pers goed is geïnstalleerd, OQ dat de producten ook op de uiterste instellingen goed zijn, en PQ dat het in echte productie goed blijft gaan. Zo weet je het vooraf. Metingen aan het onderdeel volstaan als je achteraf alles kunt controleren.',
        },
      ],
      parts: [
        {
          id: 'meaning',
          title: 'Wat validatie is',
          teach: [
            'Validatie betekent met vastgelegd bewijs aantonen dat een proces steeds goede producten maakt, voordat de serieproductie begint. Het is verplicht waar je het resultaat achteraf niet volledig kunt controleren, zoals bij medische hulpmiddelen; de standaardreferentie is de GHTF-richtlijn voor procesvalidatie. De auto-industrie heeft een eigen vrijgaveroute, PPAP, die in het onderwerp Matrijzen aan bod komt.\n\nDe inspanning is echt: weken runs, meten en rapporten. In ruil ligt het proces vast en is elke latere wijziging een bewuste keuze.',
          ],
          why: [
            'Waar je een product achteraf niet volledig kunt keuren, moet het proces zelf het bewijs leveren. Vooraf vastgelegd bewijs laat zien dat elk product goed wordt.',
          ],
          simpler: [
            'Denk aan een zwemdiploma. Je krijgt het pas na bewijs dat je het kunt, voordat je in diep water mag. Zo toont validatie vooraf aan dat een proces steeds goede producten maakt.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'steps',
          title: 'IQ, OQ en PQ',
          model: { id: 'eng.moulding.validation.steps', after: 0 },
          teach: [
            'IQ/OQ/PQ zijn de drie stappen. IQ, installatiekwalificatie: pers, matrijs, droger en temperatuurregelaars zijn volgens specificatie geïnstalleerd en gekalibreerd.\n\nOQ, operationele kwalificatie: het proces draait op de randen van zijn venster, bijvoorbeeld lage en hoge nadruk en smelttemperatuur, en de producten zijn daar nog goed. Dat legt de grenzen vast. PQ, prestatiekwalificatie: onder normale productieomstandigheden, vaak drie runs met verschillende materiaalpartijen en diensten, blijft het proces goed.',
          ],
          why: [
            'Elke stap bewijst iets anders. De installatie moet kloppen, het proces moet de randen van zijn venster aankunnen en het moet in productie goed blijven.',
          ],
          simpler: [
            'Denk aan een toneelstuk. Eerst staat het decor goed, dan oefen je de moeilijkste scènes, en daarna speel je voor publiek. Zo volgen IQ, OQ en PQ op elkaar.',
          ],
          ask: ['r2'],
        },
        {
          id: 'monitor',
          title: 'Bewaken na de validatie',
          teach: [
            'Na de validatie ligt het venster vast en bewaak je het. Het productgewicht is een goedkoop, sterk signaal: verandert het vullen of nadrukken, dan verandert het gewicht. Weeg elk uur een shot en zet het in een regelkaart (control chart, zie de kwaliteitsmodule): dan zie je verloop vroeg. De Cpk, de procescapabiliteit, is hoe vaak drie standaardafwijkingen passen tussen het gemiddelde en de dichtstbijzijnde grens; 1,33 of meer is een gangbaar doel.\n\nEen holtedruksensor in de matrijs gaat verder: die controleert elk shot van elke holte en sorteert slechte uit.',
          ],
          why: [
            'Een gewicht verandert zodra vullen of nadrukken verandert. Regelgrenzen om het gemiddelde laten verloop zien voordat het product slecht wordt.',
          ],
          simpler: [
            'Denk aan het wegen op de badkamerweegschaal. Doe je het regelmatig, dan zie je verloop vroeg en kun je bijsturen. Zo laat de wekelijkse weging van producten een proces vroeg afwijken.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'revalid',
          title: 'Hervalidatie bij wijzigingen',
          teach: [
            'Hervalidatie is de validatie geheel of gedeeltelijk herhalen na een wijziging. Typische aanleidingen: een grote matrijsreparatie, een verhuizing naar een andere pers, een nieuwe materiaalleverancier of een instelling buiten het gevalideerde venster.\n\nEen manager weegt die kosten tegen flexibiliteit: een gevalideerde matrijs kan niet zomaar naar een vrije pers. Bedrijven die holtedrukcurves vastleggen, kunnen laten zien dat de nieuwe pers gelijk loopt met de oude, wat hervalidatie korter maakt. Geloofwaardige vragen: welke wijzigingen geven hier hervalidatie, en wat bewaken jullie elk shot?',
          ],
          why: [
            'Een nieuwe pers, een reparatie of een andere leverancier verandert wat het proces doet. Het eerdere bewijs geldt dan niet meer, dus moet het opnieuw.',
          ],
          simpler: [
            'Denk aan een brandblusser die na een val opnieuw gekeurd moet worden. Het oude keurmerk geldt niet meer. Zo moet een proces opnieuw bewijzen dat het goed is na een grote wijziging.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'cap',
          title: 'PQ-data van een dop',
          example: {
            kind: 'faded',
            text: 'PQ-data van een medische dop: 125 shots gewogen, gemiddeld productgewicht 4,820 g, standaardafwijking 0,006 g, een maat voor de spreiding. In de OQ waren de producten nog goed tussen 4,780 en 4,860 g.\n\nDe regelgrenzen liggen op 4,820 ± 3 × 0,006 = 4,820 ± 0,018 g, dus 4,802 tot 4,838 g, en de Cpk is 0,040 / (3 × 0,006) = 2,2.',
            ask: 'Wat zegt dat over het alarm en de marge tot de OQ-grenzen?',
            reveal: 'De dichtstbijzijnde OQ-grens ligt 0,040 g van het gemiddelde. Het proces slaat alarm lang voordat producten slecht worden, en met een Cpk van 2,2 is er ruim voldoende marge.',
          },
          pictures: [
            { id: 'eng.moulding.validation.limits', alt: 'Tabel van de regelgrenzen en de OQ-grenzen van het productgewicht van een medische dop.' },
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “We hebben hem op pers zeven gevalideerd. Als hij verhuist, moet er minstens een OQ op de nieuwe pers, en de holtedrukcurves moeten gelijk zijn.”',
      recall: [
        {
          q: 'Elk uur weeg je een product en zet je het gewicht in een grafiek. De grenzen staan op het gemiddelde plus en min drie standaardafwijkingen, berekend uit je eigen gewichten. Wat vertelt een punt buiten die grenzen?',
          options: ['Dat het product niet meer aan de tekening voldoet', 'Dat de pers niet goed genoeg is voor dit product', 'Dat de klant deze producten waarschijnlijk afkeurt', 'Dat er waarschijnlijk iets in het proces is veranderd'],
          answer: 'Dat er waarschijnlijk iets in het proces is veranderd',
          why: 'Zolang er niets verandert, valt het gewicht bijna steeds binnen deze grenzen. Een punt erbuiten is dus een vroeg signaal, ook al is het product nog goed. Of het product goed is, lees je af aan de tolerantie op de tekening; die staat los van deze grenzen.',
        },
        {
          q: 'De Cpk zegt hoeveel ruimte een proces heeft tot de afkeurgrens. Een spuitgietproces heeft 1,0, terwijl 1,33 of meer het gangbare doel is. Wat betekent dat?',
          options: ['De matrijs is te koud ingesteld voor het proces', 'Het proces heeft ruim voldoende marge tot de grens', 'Te weinig marge: kleine schommelingen geven afkeur', 'Het gewicht is niet gemeten in de PQ'],
          answer: 'Te weinig marge: kleine schommelingen geven afkeur',
          why: 'De Cpk meet de afstand tot de dichtstbijzijnde grens in drie standaardafwijkingen. Bij 1,0 ligt de grens op die afstand, zonder reserve.',
        },
        {
          q: 'Een fabriek heeft haar spuitgietproces gevalideerd. De pers stond goed en was gekalibreerd, en drie gewone productieruns gaven goede producten. Later zakt de nadruk (de druk na het vullen) een beetje, nog binnen de toegestane grens, en toch is er afkeur. Welke stap is waarschijnlijk overgeslagen?',
          options: [
            'IQ, de controle van de installatie',
            'OQ, de proef met hoge en lage instellingen',
            'PQ, de proef in gewone productie',
            'PPAP, de vrijgave in de auto-industrie',
          ],
          answer: 'OQ, de proef met hoge en lage instellingen',
          why: 'In de OQ draai je expres op de hoogste en laagste toegestane instelling en kijk je of de producten goed blijven. Was dat gedaan, dan was gebleken dat de grens te ruim stond. De IQ en de PQ zijn er wel geweest. PPAP is geen van de drie stappen.',
        },
        {
          q: 'Van een spuitgietproces is met proeven bewezen dat het goede producten geeft. Welke verandering vraagt er meestal om dat bewijs opnieuw te leveren?',
          hint: 'Waarop is het bewijs geleverd? Zoek de verandering die een groot deel daarvan vervangt.',
          options: ['Een nieuwe operator in de nachtdienst', 'De matrijs naar een andere pers verhuizen', 'Een shot per uur wegen', 'De ontluchting schoonmaken bij de wissel van dienst'],
          answer: 'De matrijs naar een andere pers verhuizen',
          why: 'Een andere pers kan veranderen wat het proces doet, dus het bewijs moet opnieuw.',
        },
        {
          q: 'Validatie is vooraf met vastgelegd bewijs aantonen dat een proces goede producten maakt. Voor welke producten is dat bij spuitgieten verplicht?',
          options: ['Producten die achteraf niet te keuren zijn', 'Producten in grote series', 'Producten uit matrijzen met meerdere holtes', 'Producten van hygroscopische kunststof'],
          answer: 'Producten die achteraf niet te keuren zijn',
          why: 'Kun je een product achteraf niet volledig keuren, dan moet het proces vooraf zijn bewezen. Dat geldt bij medische hulpmiddelen.',
        },
        {
          q: 'De laatste stap van een validatie (PQ) is een paar keer echt produceren. Waarom doe je dat met verschillende materiaalpartijen en diensten?',
          options: ['Om aan te tonen dat het proces goed blijft bij normale variatie', 'Om de grenzen van het procesvenster voor de pers vast te leggen', 'Om te controleren of de pers goed ter plaatse is geïnstalleerd', 'Om de goedkoopste materiaalpartij te vinden'],
          answer: 'Om aan te tonen dat het proces goed blijft bij normale variatie',
          why: 'De PQ toont de prestatie in echte productie, waar partijen en diensten wisselen. De randen van het venster zijn in de OQ getest en de installatie in de IQ.',
        },
      ],
      practice: [
        {
          q: 'Bij de validatie van een spuitgietproces bouw je het bewijs in stappen op. Wat bewijs je met elke stap?',
          kind: 'match',
          pairs: [
            ['IQ', 'Pers, matrijs en droger zijn goed geïnstalleerd en gekalibreerd'],
            ['OQ', 'Het proces blijft goed op de randen van het venster'],
            ['PQ', 'Het proces blijft goed bij echte productie met meer partijen'],
            ['Hervalidatie', 'Opnieuw bewijzen na een grote wijziging'],
          ],
          why: 'Eerst moet vaststaan dat de apparatuur goed is geïnstalleerd (IQ), anders zegt een proef niets. Dan zoek je de grenzen op (OQ), en daarna bewijs je het in echte productie (PQ). Na een grote wijziging geldt het oude bewijs niet meer.',
        },
        {
          q: 'Van een proces is bewezen dat het goede producten geeft. Na sommige veranderingen moet dat opnieuw. Na welke? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een nieuwe operator', 'Een grote matrijsreparatie', 'Een nieuwe materiaalleverancier', 'Een shot per uur wegen'],
          answers: ['Een grote matrijsreparatie', 'Een nieuwe materiaalleverancier'],
          why: 'Een reparatie of een andere leverancier verandert wat het proces doet. Een nieuwe operator of het wegen niet.',
        },
      ],
      situation: {
        scene: 'Je helpt een medische spuitgieter met de voorbereiding op een klantaudit. De productiemanager wil volgende week een gevalideerde matrijs naar een vrije pers verhuizen om de vraag bij te houden.\n\n“Het is dezelfde matrijs met dezelfde instellingen, wat kan er misgaan?”',
        ask: 'Wat zeg je?',
        model: 'De matrijs is dezelfde, maar de pers niet: een andere schroef en een andere besturing kunnen veranderen wat de holte bereikt. Verhuizen is een aanleiding voor hervalidatie, minstens een OQ op de nieuwe pers.\n\nAls we de holtedrukcurves van de oude pers hebben, kunnen we laten zien dat de nieuwe gelijk loopt en houden we het kort. Kan kwaliteit deze week zeggen wat de minimale hervalidatie is, zodat de verhuizing geen auditbevinding wordt?',
        rubric: [
          'Noemt de verhuizing als aanleiding voor hervalidatie',
          'Stelt een passende hervalidatie voor, zoals een OQ',
          'Gebruikt holtedrukdata om die korter te maken',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit wat IQ, OQ en PQ bewijzen en waarom een gevalideerde matrijs niet zomaar van pers wisselt.',
      terms: [
        { term: 'Validatie', def: 'Met vastgelegd bewijs aantonen dat een proces steeds goede producten maakt.' },
        { term: 'IQ/OQ/PQ', def: 'Installatie-, operationele en prestatiekwalificatie: de drie stappen van procesvalidatie.' },
        { term: 'Productgewicht', def: 'Het gewicht van een gespoten product; een goedkoop, sterk signaal van hoe goed het gevuld en nagedrukt is.' },
        { term: 'Hervalidatie', def: 'Een validatie geheel of gedeeltelijk herhalen na een wijziging, zoals een verhuizing naar een andere pers.' },
      ],
    },
    {
      id: 'eng.moulding.tooling',
      gist: 'Een matrijs is een grote investering: plan preventief onderhoud op de shotteller, meestal elke 50.000 tot 100.000 shots, en kort wissels in met SMED.',
      film: 'eng.moulding.tooling',
      figure: 'eng.moulding.mould',
      title: 'Matrijzen, wissels en onderhoud',
      pre: [
        {
          q: 'Een klant bestelt een nieuwe matrijs voor een middelgroot technisch product. Wat is een realistische levertijd tot de eerste proefproducten?',
          options: ['Ongeveer een week', 'Ongeveer 10 tot 16 weken', 'Ongeveer twee jaar', 'Ongeveer twee dagen'],
          answer: 'Ongeveer 10 tot 16 weken',
          why: 'Ontwerp, staal, bewerken, assembleren en de eerste proeven kosten meestal zo’n drie maanden of meer.',
        },
      ],
      parts: [
        {
          id: 'cost',
          title: 'Wat een matrijs is en kost',
          teach: [
            'Een matrijs is precisiegereedschap van gehard staal, met holtes, koelkanalen, uitwerppennen en ontluchting, en weegt vaak honderden kilo’s. Een eenvoudige matrijs kost meestal vanaf zo’n €20.000; een meervoudige of grote automatrijs al snel €100.000 tot €300.000.\n\nDe levertijd is meestal 10 tot 16 weken, plus proefspuitingen. T1 is de eerste proef: de eerste shots uit de nieuwe matrijs. Na correcties volgen T2, T3, tot de klant de producten vrijgeeft.',
          ],
          why: [
            'Een matrijs wordt uit gehard staal gebouwd met veel nauwkeurige onderdelen. Het ontwerp, het bewerken en de proeven zijn veel werk, en dat verklaart de prijs en de levertijd.',
          ],
          simpler: [
            'Denk aan een gietvorm voor tinnen soldaatjes. Elk detail van het soldaatje, zelfs de knopen, moet in de vorm worden uitgesneden, en dat kost een vakman veel tijd. Daarom kost zo’n vorm veel geld en komt het eerste soldaatje laat.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'runners',
          title: 'Koudkanaal of heetkanaal',
          teach: [
            'Het aanspuitsysteem is het kanalenstelsel dat de kunststof van de spuitmond, de neus van de cilinder, naar de holtes brengt. Een koudkanaal stolt mee met de producten en wordt uitgeworpen, als afval of maalgoed.\n\nEen heetkanaal houdt de kunststof vloeibaar in de matrijs, in een verwarmd verdeelblok: een stalen blok met kanalen en verwarming. Geen aanspuitafval en vaak een kortere cyclus, maar een duurdere matrijs en meer dat kapot kan: elke verwarmingszone, een apart geregeld verwarmingselement, kan doorbranden, en het blok kan lekken.',
          ],
          why: [
            'In een koudkanaal stolt de kunststof mee met het product en wordt afval. In een verwarmd verdeelblok blijft de kunststof vloeibaar, maar elk verwarmd deel kan stukgaan.',
          ],
          simpler: [
            'Denk aan een fonduepan boven een brandertje. De kaas blijft vloeibaar zolang de pan warm is. Een lepel kaas die buiten de pan blijft liggen, stolt en wordt afval. Zo werken een heetkanaal en een koudkanaal.',
          ],
          ask: ['r1'],
        },
        {
          id: 'upkeep',
          title: 'Preventief onderhoud op de shotteller',
          teach: [
            'Matrijzen hebben preventief onderhoud nodig, gepland voordat ze stukgaan, meestal elke 50.000 tot 100.000 shots, afhankelijk van matrijs en kunststof: ontluchting schoonmaken, uitwerppennen checken, koelkanalen ontkalken en de deellijn controleren.\n\nDe shotteller, een teller op de matrijs die er bij elke cyclus één bijtelt, vertelt wanneer. Onderhoud overslaan zie je later terug als braam, short shots en langere cycli. Ook de levensduur wordt gepland: een productiematrijs van gehard staal wordt vaak gebouwd voor een miljoen shots of meer.',
          ],
          why: [
            'Slijtage groeit met het aantal shots, niet met de tijd. De shotteller telt dus precies wat de matrijs heeft meegemaakt, en daarmee plan je de beurt voordat een fout ontstaat.',
          ],
          simpler: [
            'Denk aan een waterfilter dat na een vast aantal liters wordt vervangen. Je telt de liters, niet de dagen, en je wacht niet tot het water slecht smaakt. Zo geeft de shotteller aan wanneer een matrijs onderhoud krijgt.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'changeover',
          title: 'Matrijswissels en SMED',
          teach: [
            'Een matrijswissel duurt meestal 1 tot 2 uur: water en heetkanaal loskoppelen, de matrijs eruit takelen, de nieuwe opspannen, opwarmen, en de eerste producten laten goedkeuren.\n\nMet SMED, single-minute exchange of die (omstellen binnen een paar minuten), breng je dat naar 15 tot 30 minuten: de volgende matrijs voorverwarmen, standaard opspanplaten, zodat elke matrijs op dezelfde manier vastgaat, en snelkoppelingen voor water en stroom gebruiken, en alles wat kan al doen terwijl de pers nog draait.',
          ],
          why: [
            'Tijdens de wissel staat de pers stil. Werk dat al kan terwijl de pers draait, haalt tijd uit de stilstand, dus verschuif je zoveel mogelijk naar buiten de wissel.',
          ],
          simpler: [
            'Denk aan een restaurant dat de volgende tafel al dekt terwijl gasten nog eten. Zo hoeft de zaal niet te wachten. Zo haalt SMED werk uit de stilstand door het vooraf te doen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'ownership',
          title: 'Wie bezit en onderhoudt de matrijs',
          teach: [
            'Meestal betaalt de klant de matrijs en is hij eigenaar; de spuitgieter bewaart en onderhoudt hem. Dat geeft een discussie die engineers goed kennen: wie betaalt een versleten deellijn of een kapotte schuif, een verschuivend stalen blok in de matrijs? Het onderhoud, of de klant als eigenaar?\n\nGoede bedrijven leggen het vast in het contract en houden per matrijs een logboek bij: shots, reparaties, reservedelen. Een scherpe vraag: “Waar staat deze matrijs in zijn levensduur, en wat is de volgende grote reparatie?”',
          ],
          why: [
            'Wie een matrijs gebruikt, belast de matrijs; wie de eigenaar is, betaalt de aanschaf. Zonder afspraak is niet duidelijk wie een versleten onderdeel moet betalen, en dat wordt een discussie.',
          ],
          simpler: [
            'Denk aan een gehuurde boormachine. Wie betaalt als de boor slijt: de huurder die ermee boort, of de eigenaar? Daarom leg je dat vooraf vast, zoals bij een matrijs in het contract.',
          ],
          ask: ['r5'],
        },
        {
          id: 'smed',
          title: 'SMED bij veertig wissels per week',
          example: {
            kind: 'worked',
            text: 'Een spuitgieterij doet 40 matrijswissels per week van 90 minuten: 60 uur perstijd. Een SMED-project brengt ze naar 30 minuten: 40 × 1 uur = 40 uur per week bespaard. Bij een machinetarief van €60 per uur, wat een uur perstijd kost inclusief operator, energie en afschrijving, is dat €2.400 per week, of zo’n €110.000 per jaar bij 46 weken.\n\nDe investering: snelkoppelingen en opspanplaten voor €40.000 en een voorwarmstation voor €15.000. Terugverdientijd: €55.000 / €2.400 ≈ 23 weken, ongeveer een half jaar, en kleinere series worden mogelijk.',
          },
          film: true,
          ask: ['r0'],
        },
      ],
      said: 'Wat engineers zeggen: “Die matrijs staat op 120.000 shots en is nog niet in de gereedschapmakerij geweest. Geen wonder dat hij braam geeft.”',
      recall: [
        {
          q: 'Persen staan twee dagen per week stil, want er zijn te weinig orders. Een projectleider wil matrijzen sneller wisselen. Als besparing telt hij de vrije uren maal het tarief van de machine. Wat vind je daarvan?',
          options: ['Te laag: een vrij uur is de verkoopprijs van de producten waard', 'Goed: een pers kost geld per uur, dus vrije uren zijn geld', 'Te mooi: vrije uren leveren pas geld op als er werk is', 'Zinloos: snel wisselen helpt niet als er tijd over is'],
          answer: 'Te mooi: vrije uren leveren pas geld op als er werk is',
          why: 'Een vrij uur betaalt zich terug als je er producten in maakt die je verkoopt, of als het overwerk vervangt. Een lege pers verdient niets. Sneller wisselen kan nog wel helpen, want kleinere series worden dan betaalbaar.',
        },
        {
          q: 'In een heetkanaal blijft de kunststof vloeibaar tot in de holte van de matrijs. In een koudkanaal stolt ze in de kanalen mee met het product. Wat is het grootste voordeel van een heetkanaal?',
          options: ['De matrijs is eenvoudiger en dus goedkoper', 'De matrijs heeft minder verwarming nodig', 'Je hebt geen afval uit de kanalen per shot', 'De matrijs hoeft niet meer te worden gekoeld'],
          answer: 'Je hebt geen afval uit de kanalen per shot',
          why: 'Er stolt niets in de kanalen, dus er is per shot niets weg te gooien of te malen. Vaak wordt de cyclus ook korter, want dikke kanalen hoeven niet af te koelen. De matrijs zelf is juist duurder, door de verwarming.',
        },
        {
          q: 'Een fabriek wil een vorm voor kunststof producten onderhouden voordat hij kapotgaat. Soms draait hij drie weken non-stop, soms ligt hij een maand op de plank. Waaraan zie je het best wanneer onderhoud nodig is?',
          options: ['Aan hoe oud de vorm is, in weken', 'Aan hoeveel producten er worden afgekeurd', 'Aan hoe vaak hij in en uit de pers is gehaald', 'Aan de teller die bijhoudt hoe vaak hij is gebruikt'],
          answer: 'Aan de teller die bijhoudt hoe vaak hij is gebruikt',
          why: 'Een vorm slijt van elke keer sluiten, vullen en openen. Zo’n keer heet een shot, en de shotteller telt ze. In de kast slijt hij bijna niet, dus weken zeggen weinig. Wacht je tot de afkeur stijgt, dan ben je te laat.',
        },
        {
          q: 'Bij een matrijswissel staat de pers twee uur stil. Een groot deel daarvan wacht iedereen tot de nieuwe matrijs in de pers warm genoeg is. Wat verkort de stilstand het meest?',
          options: ['De nieuwe matrijs buiten de pers al op temperatuur brengen', 'De laatste order op de oude matrijs op hogere snelheid draaien', 'Een sterkere kraan gebruiken om de matrijzen te tillen', 'De wissel naar de nachtdienst van de fabriek verschuiven'],
          answer: 'De nieuwe matrijs buiten de pers al op temperatuur brengen',
          why: 'Het opwarmen duurt even lang, maar de pers maakt intussen nog producten van de vorige order. Dat is het idee van SMED: haal werk uit de stilstand. Een sterkere kraan bespaart hooguit een paar minuten.',
        },
        {
          q: 'Bij de eerste proef met een nieuwe matrijs zijn de producten nog niet goed. Wat gebeurt er normaal daarna?',
          options: ['De matrijs gaat meteen in productie na de proef', 'De matrijs wordt afgekeurd en vervangen door een nieuwe', 'De pers wordt aangepast tot het product goed is', 'Correcties en een nieuwe proef, tot de klant vrijgeeft'],
          answer: 'Correcties en een nieuwe proef, tot de klant vrijgeeft',
          why: 'Een eerste proef laat zien wat er nog niet klopt. Correcties en nieuwe proeven (T2, T3) volgen tot de producten goed zijn.',
        },
        {
          q: 'Een klant is eigenaar van een dure matrijs, maar die draait in de fabriek van de spuitgieter. Waarover ontstaat het eerst ruzie als het niet in het contract staat?',
          options: ['Over wie een kapot deel van de matrijs betaalt', 'Over wie het onderhoud van de pers betaalt', 'Over wie de operators van de pers opleidt', 'Over wie de stroom voor het spuitgieten betaalt'],
          answer: 'Over wie een kapot deel van de matrijs betaalt',
          why: 'De een bezit de matrijs, de ander gebruikt hem elke dag, en hij slijt. Zonder afspraak wijzen ze naar elkaar zodra er iets breekt, en intussen ligt de productie stil. De pers, de operators en de stroom horen bij de fabriek van de spuitgieter: daarover is weinig twijfel.',
        },
      ],
      practice: [
        {
          q: 'Je zit bij een overleg over spuitgietmatrijzen en het wisselen ervan. Wat betekent elke term?',
          kind: 'match',
          pairs: [
            ['Koudkanaal', 'De kunststof in de kanalen stolt mee en wordt afval'],
            ['Heetkanaal', 'De kunststof in de kanalen blijft warm en vloeibaar'],
            ['Shotteller', 'Laat zien wanneer de matrijs aan onderhoud toe is'],
            ['SMED', 'Sneller wisselen door werk te doen terwijl de pers draait'],
          ],
          why: 'Bij een koudkanaal gooi je bij elk shot de gestolde kanalen weg, een heetkanaal voorkomt dat. De shotteller telt hoe vaak de matrijs is gebruikt, en daar komt de slijtage van. SMED maakt de stilstand bij een wissel korter.',
        },
        {
          q: 'Een team wil een matrijs sneller wisselen volgens SMED: zo veel mogelijk werk doen terwijl de pers nog draait. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['De wissel filmen en elke stap klokken', 'Op die film aanwijzen welk werk ook bij een draaiende pers kan', 'Dat werk, zoals voorverwarmen, voortaan vóór de stop doen', 'Wat daarna nog in de stop zit inkorten'],
          why: 'Zonder film gokt iedereen waar de tijd blijft. De film laat zien welk werk vooraf kan. Pas als dat eruit is, loont het om de rest sneller te maken. Anders maak je werk sneller dat helemaal niet in de stilstand hoort.',
        },
      ],
      situation: {
        scene: 'Je bent bij een spuitgieter waar een klant om kleinere series vraagt.\n\nDe productiemanager zegt: “Onmogelijk, elke matrijswissel kost ons twee uur.”',
        ask: 'Hoe reageer je?',
        model: 'Kunnen we één matrijswissel filmen en de stappen splitsen in wat echt moet als de pers stilstaat en wat ervoor of erna kan? In de meeste bedrijven kunnen voorverwarmen, de volgende matrijs klaarzetten, gereedschap en waterslangen buiten de stilstand.\n\nAls we twee uur naar 30 minuten brengen, worden kleinere series betaalbaar, en kunnen we precies uitrekenen hoeveel persuren het vrijmaakt.',
        rubric: [
          'Stelt voor een echte wissel te analyseren in plaats van te discussiëren',
          'Splitst stappen bij stilstaande pers van stappen terwijl hij draait (SMED)',
          'Koppelt kortere wissels aan kleinere series en een berekende winst',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit waarom een nieuwe matrijs zo duur is, drie maanden duurt, en daarna nog onderhoud nodig heeft.',
      terms: [
        { term: 'T1', def: 'De eerste proefspuiting van een nieuwe matrijs; correcties volgen in T2, T3.' },
        { term: 'Koudkanaal', def: 'Aanspuitkanaal dat meestolt met de producten en als afval of maalgoed wordt uitgeworpen.' },
        { term: 'Heetkanaal', def: 'Verwarmd verdeelblok dat de kunststof vloeibaar houdt tot aan de holtes.' },
        { term: 'Preventief onderhoud', def: 'Onderhoud gepland vóór het defect, bij een matrijs meestal op aantal shots.' },
        { term: 'Shotteller', def: 'Teller op de matrijs die aangeeft hoeveel cycli hij heeft gemaakt.' },
        { term: 'SMED', def: 'Single-minute exchange of die: methode om omsteltijd te verkorten door werk buiten de stilstand te leggen.' },
      ],
    },
    {
      id: 'eng.moulding.mouldparts',
      gist: 'De kunststof gaat via aanspuitkegel, verdeelkanalen en aanspuitpunt de holte in; wanden in openingsrichting hebben lossingshoek nodig, een ondersnijding kost meestal een schuif.',
      film: 'eng.moulding.mouldparts',
      figure: 'eng.moulding.mould',
      title: 'Binnen in een matrijs',
      pre: [
        {
          q: 'Een pers spuit gesmolten kunststof in een matrijs die vier producten tegelijk maakt. Door welk deel gaat de kunststof het eerst?',
          options: ['Door de smalle ingangen van de vier vormen', 'Door het kegelvormige kanaal waar de pers tegenaan drukt', 'Door de sleufjes waar de lucht uit ontsnapt', 'Door de gaten van de pennen die het product uitduwen'],
          answer: 'Door het kegelvormige kanaal waar de pers tegenaan drukt',
          why: 'Dat eerste kanaal heet de aanspuitkegel. Daarna splitst de weg zich in kanalen naar de vier vormen, en pas aan het eind zit de smalle ingang van elke vorm. De kegel loopt taps toe, zodat de gestolde kunststof er makkelijk uit komt.',
        },
      ],
      parts: [
        {
          id: 'halves',
          title: 'Twee helften en de kunststofroute',
          teach: [
            'Een matrijs heeft twee helften. De vaste helft zit tegen de spuitmond (nozzle) van de machine en vormt meestal de zichtkant van het product. De bewegende helft gaat open en bevat de uitwerpers.\n\nDe weg van de kunststof: de aanspuitkegel, een kegelvormig kanaal, brengt hem de matrijs in; verdeelkanalen (runners) verdelen hem over de holtes; het aanspuitpunt, de smalle ingang van elke holte, laat hem binnen. Dat is expres smal: het bevriest als eerste, wat de nadruk beëindigt, en laat een klein merkje achter.',
          ],
          why: [
            'De kunststof komt in de matrijs door één ingang en wordt over de holtes verdeeld. Het smalle aanspuitpunt bevriest als eerste, en dat sluit de holte af.',
          ],
          simpler: [
            'Denk aan een spaarvarken: een holle vorm met één smalle gleuf als enige weg naar binnen. Zo komt kunststof een matrijs in: door één smalle opening die als eerste dichtvriest.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'gates',
          title: 'Aanspuitingen en koeling',
          teach: [
            'Er zijn een paar soorten aanspuitingen. Een randaanspuiting (edge gate) zit op de deellijn, waar de helften elkaar raken: eenvoudig, maar het aanspuitmateriaal moet eraf geknipt worden. Een tunnelaanspuiting is schuin onder de deellijn geboord, zodat het aanspuitmateriaal bij het uitwerpen vanzelf afschuift.\n\nKoelkanalen lopen door de platen. Waar een boor niet komt, zoals in een hoge kern, wordt water in de kern op en neer geleid. De ontluchting, heel ondiepe sleufjes, laat de lucht eruit.',
          ],
          why: [
            'Een aanspuiting onder de deellijn wordt door de beweging van het uitwerpen afgeknipt. Een koelkanaal moet dicht bij de holte zitten om warmte af te voeren, ook waar een boor niet komt.',
          ],
          simpler: [
            'Denk aan de onderdelen van een plastic modelbouwdoos, die aan hun frame hangen via dunne bruggetjes. Je breekt een onderdeel eraf en er blijft een klein merkje achter. Een tunnelaanspuiting laat het aanspuitmateriaal bij het uitwerpen vanzelf afbreken, en laat ook maar een klein merkje achter.',
          ],
          ask: ['r1'],
        },
        {
          id: 'eject',
          title: 'Uitwerpen en lossingshoek',
          teach: [
            'Als de matrijs opengaat, blijft het product op de kern van de bewegende helft. Een uitwerppen, een stalen pen die het product eraf duwt, laat een klein rond merkje achter, meestal aan de binnenkant. Grote dunne producten worden door een hele plaat afgeduwd, zodat ze niet vervormen.\n\nElke wand in de openingsrichting heeft een lossingshoek nodig: een kleine helling, vaak zo’n 1° per kant, zodat het product loskomt zonder te schrapen. Een structuuroppervlak (texture) heeft meer nodig.',
          ],
          why: [
            'Het product krimpt op de kern en blijft daar vastzitten. Een lossingshoek laat het product los komen in plaats van schuren, en pennen duwen het eraf.',
          ],
          simpler: [
            'Denk aan een emmer voor zandkastelen. Die is bovenaan wijder dan onderaan, dus als je hem omkeert, glijdt het zand eruit zonder te schrapen. Een lossingshoek geeft het product dezelfde lichte taps toelopende vorm, zodat het schoon loskomt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'undercut',
          title: 'Ondersnijdingen en schuiven',
          teach: [
            'Een ondersnijding is elke vorm die het rechte lossen blokkeert: een zijgat, een snaphaak, schroefdraad. Een schuif is een stalen blok dat opzij beweegt, aangedreven door een schuine pen terwijl de matrijs opengaat, en de ondersnijding vrijmaakt voor het uitwerpen.\n\nSchuiven maken een product mogelijk, maar elke schuif kost geld, heeft bewegende delen die slijten, en vraagt onderhoud. De vraag “kan de ontwerper deze ondersnijding vermijden?” is vaak duizenden euro’s waard.',
          ],
          why: [
            'Een vorm die opzij wijst, blokkeert het rechte lossen. Een schuif beweegt eerst opzij en maakt de vorm vrij, maar elke schuif is extra staal dat slijt.',
          ],
          simpler: [
            'Denk aan een mok met een oor die je uit een strakke kartonnen huls tilt. Het oor steekt opzij en blijft haken, dus je moet de huls eerst opzij openen. Een schuif opent de matrijs op dezelfde manier opzij voordat het product eruit komt.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'housing',
          title: 'Een behuizing met schuiven',
          example: {
            kind: 'worked',
            text: 'Een 2-voudige matrijs voor een behuizing. De weg: spuitmond, aanspuitkegel, een koudkanaal, dan een tunnelaanspuiting in elke holte. Elke behuizing heeft een clip aan de zijkant, dus elke holte heeft een schuif.\n\nElk product weegt 18 g en het aanspuitmateriaal 6 g, dus één shot is 2 × 18 + 6 = 42 g. Het aanspuitmateriaal is 6 / 42 = 14 % van alle kunststof door de pers. Staat de klant tot 15 % maalgoed toe, vermalen aanspuitingen en afkeur die terug de trechter in gaan, dan kan het er net in; bij een grens van 10 % is een deel afval.\n\nDe vraag van de matrijzenmaker: kan een heetkanaal, dat de kunststof vloeibaar houdt tot het aanspuitpunt, die 6 g per shot weghalen?',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “De schuif van holte twee vreet weer in. Die moet een nieuwe slijtplaat voordat hij vastloopt.”',
      recall: [
        {
          q: 'De kunststof stroomt door een expres smal gemaakte ingang de holte van een matrijs in. Daarna perst de pers nog even kunststof bij. Waarom is die ingang zo smal?',
          options: ['Hij stolt als eerste en sluit zo het product af', 'Hij laat per seconde meer kunststof de holte in', 'Hij koelt het midden van het product extra', 'Hij maakt de matrijs een stuk goedkoper'],
          answer: 'Hij stolt als eerste en sluit zo het product af',
          why: 'Een dun stukje kunststof koelt sneller af dan het product erachter. Is de ingang dicht, dan kan er niets terugstromen en mag de pers stoppen met bijpersen. Een brede ingang blijft lang open en laat een grote plek achter op het product.',
        },
        {
          q: 'Kunststof komt een matrijs in door een kanaaltje. Na het spuiten zit het gestolde kanaaltje vaak nog aan het product. Bij een tunnelaanspuiting loopt het schuin door het staal. Wat levert dat op?',
          hint: 'Bedenk waar dit aanspuitpunt zit: onder de deellijn, schuin in het staal. Welk werk na het spuiten zou dat kunnen schelen?',
          options: ['De matrijs heeft bij het kanaaltje geen koeling nodig', 'De matrijs is goedkoper dan een met een recht kanaaltje', 'Op het product is niet te zien waar het kanaaltje zat', 'Het kanaaltje breekt vanzelf af als het product eruit gaat'],
          answer: 'Het kanaaltje breekt vanzelf af als het product eruit gaat',
          why: 'Het product wordt recht naar buiten geduwd, en het schuine kanaaltje wordt daarbij langs het staal afgesneden. Niemand hoeft het dus met de hand af te knippen. Er blijft wel een klein merkje achter.',
        },
        {
          q: 'De wanden van een kunststof product staan vaak een klein beetje schuin. Die schuinte heet een lossingshoek. Waar is die voor?',
          hint: 'Denk aan een zandvorm die je omkeert. Waarom is een emmer bovenaan wijder dan onderaan?',
          options: ['Om het product sneller te laten koelen', 'Om het product zonder schrapen los te laten komen', 'Om het product sterker te maken na het uitwerpen', 'Om lucht uit de holte te laten ontsnappen'],
          answer: 'Om het product zonder schrapen los te laten komen',
          why: 'Bij rechte wanden schuurt het product over de hele diepte langs het staal als het eruit gaat. Dat geeft krassen, of het blijft klemmen. Staan de wanden schuin, dan komt het na een klein stukje overal los, zoals zand uit een emmertje.',
        },
        {
          q: 'Sommige matrijzen hebben een schuif: een blok dat opzij beweegt. Door welk kenmerk van het product is die nodig?',
          hint: 'De matrijs opent in één richting. Welke vorm zit dan in de weg?',
          options: ['Een dikke wand in het product', 'Een lange vloeiweg van de kunststof in de holte', 'Een ondersnijding, zoals een zijgat of snaphaak', 'Een groot vlak oppervlak van het product'],
          answer: 'Een ondersnijding, zoals een zijgat of snaphaak',
          why: 'Een ondersnijding blokkeert het rechte lossen, dus moet er eerst een blok opzij.',
        },
        {
          q: 'Een matrijs voor twee behuizingen per shot krijgt in elke holte een schuif, een blok dat opzij beweegt. Wat brengen die twee schuiven met zich mee, behalve hogere bouwkosten?',
          options: ['Meer bewegende delen die slijten en onderhoud vragen', 'Meer koelkanalen die tussen de holtes moeten lopen', 'Een lagere sluitkracht voor de matrijs', 'Minder braam op de deellijn'],
          answer: 'Meer bewegende delen die slijten en onderhoud vragen',
          why: 'Elke schuif is extra staal dat beweegt en slijt. Schuiven maken een vorm mogelijk, maar kosten geld en onderhoud.',
        },
      ],
      practice: [
        {
          q: 'In een matrijs krijgt gesmolten kunststof haar vorm. Welk deel van de matrijs doet wat?',
          kind: 'match',
          pairs: [
            ['Aanspuitkegel', 'Brengt de kunststof de matrijs in'],
            ['Verdeelkanalen', 'Verdelen de kunststof over de holtes'],
            ['Aanspuitpunt', 'Smalle ingang die als eerste bevriest'],
            ['Ontluchting', 'Laat de lucht uit de holte'],
          ],
          why: 'De kunststof komt binnen door de kegel, verdeelt zich over de kanalen en gaat door een smalle ingang de vorm in. Omdat die ingang zo smal is, stolt hij het eerst en sluit hij de vorm af. De lucht die er zat, moet er ook uit: dat doet de ontluchting.',
        },
        {
          q: 'Een matrijs opent in één richting. Welke vormen van een product zitten dan in de weg bij het lossen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een zijgat', 'Een snaphaak', 'Een lossingshoek', 'Schroefdraad', 'Een verdeelkanaal'],
          answers: ['Een zijgat', 'Een snaphaak', 'Schroefdraad'],
          why: 'Een zijgat, een snaphaak en schroefdraad steken opzij uit het product, dus ze vragen een schuif. Een lossingshoek helpt juist.',
        },
      ],
      situation: {
        scene: 'In de gereedschapmakerij laat een matrijzenmaker je een matrijs op de werkbank zien met een versleten schuif. De productiemanager naast je vraagt waarom deze matrijs zoveel meer onderhoud nodig heeft dan de andere.',
        ask: 'Wat vraag je de matrijzenmaker?',
        model: 'Hoeveel schuiven heeft deze matrijs vergeleken met de andere, en hoe vaak moet er aan elke schuif gewerkt worden? Bewegende delen slijten, dus een matrijs met vier schuiven heeft altijd meer zorg nodig dan een simpele open-dicht-matrijs.\n\nLiggen de slijtplaten en pennen op voorraad, en staat het reparatie-interval in het matrijslogboek? En voor de volgende versie van dit product: kan de ontwerper een van deze ondersnijdingen laten vallen?',
        rubric: [
          'Koppelt onderhoud aan het aantal bewegende delen',
          'Vraagt naar reservedelen en vastgelegde reparatie-intervallen',
          'Brengt het vermijden van ondersnijdingen in het ontwerp ter sprake',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit wat de belangrijkste delen in een matrijs zijn en waarom schuiven hem duurder maken.',
      terms: [
        { term: 'Aanspuitkegel', def: 'Het kegelvormige kanaal dat de kunststof van de spuitmond van de machine de matrijs in brengt.' },
        { term: 'Tunnelaanspuiting', def: 'Een schuin onder de deellijn geboorde aanspuiting die bij het uitwerpen vanzelf afschuift.' },
        { term: 'Uitwerppen', def: 'Een stalen pen die het product van de kern duwt als de matrijs opengaat.' },
        { term: 'Lossingshoek', def: 'Een kleine helling op wanden in de openingsrichting, zodat het product loskomt.' },
        { term: 'Ondersnijding', def: 'Een vorm, zoals een zijgat of snaphaak, die het rechte lossen uit de matrijs blokkeert.' },
        { term: 'Schuif', def: 'Een stalen blok in de matrijs dat opzij beweegt om een ondersnijding vrij te maken voor het uitwerpen.' },
      ],
    },
    {
      id: 'eng.moulding.mouldcare',
      gist: 'Maak van de shotteller een onderhoudskalender en lees in het matrijslogboek of een terugkerende fout een ontwerpprobleem is; kort wissels in met SMED.',
      figure: 'eng.moulding.mould',
      title: 'Matrijsonderhoud en wissels plannen',
      pre: [
        {
          q: 'Een matrijs heeft elke 80.000 shots preventief onderhoud nodig en maakt 2.000 shots per dag. Hoe vaak is dat?',
          options: ['Elke 4 dagen', 'Elke 8 dagen', 'Elke 400 dagen', 'Elke 40 dagen'],
          answer: 'Elke 40 dagen',
          why: '80.000 gedeeld door 2.000 per dag is 40 dagen. Je telt in shots en niet in weken, omdat een matrijs slijt van gebruik: staat hij in het rek, dan loopt de teller niet door. Draait hij in drie ploegen, dan is de beurt dus eerder.',
        },
      ],
      parts: [
        {
          id: 'calendar',
          title: 'Een kalender van de shotteller',
          teach: [
            'De shotteller zegt wanneer een matrijs aan de beurt is; de procesengineer maakt daar een kalender van. Shots per dag volgen uit draaiuren en cyclustijd, en het onderhoud wordt gepland als de matrijs er toch af gaat, aan het eind van een order.\n\nEr zijn twee niveaus: korte controles in de pers elke dienst of dag, zoals de deellijn afnemen, de ontluchting schoonmaken en op waterlekken letten, en het volledige preventieve onderhoud in de gereedschapmakerij op het shotinterval.',
          ],
          why: [
            'Onderhoud op de pers kost stilstand. Plan je het als de matrijs toch van de pers gaat, dan voeg je geen extra stilstand toe.',
          ],
          simpler: [
            'Denk aan een scheermesje dat je na een vast aantal keren scheren vervangt. Je wisselt het op een rustig moment, niet midden in de ochtendspits. Zo plan je matrijsonderhoud aan het eind van een order.',
          ],
          pictures: [
            { id: 'eng.moulding.mouldcare.levels', alt: 'Tabel van de twee niveaus van matrijsonderhoud: korte controles in de pers en volledig onderhoud in de gereedschapmakerij.' },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'wear',
          title: 'Slijtdelen en het logboek',
          teach: [
            'Slijtdelen zijn de delen die voorspelbaar slijten: uitwerppennen, slijtplaten van schuiven, de rubberen afdichtingen in het koelcircuit, heetkanaalverwarmingen en hun temperatuurvoelers. De kritische liggen per matrijs op voorraad.\n\nHet matrijslogboek legt elke reparatie vast, elk vervangen onderdeel en de shotstand op dat moment. De waarde zit in de patronen: moet dezelfde schuif elke 30.000 shots worden gerepareerd, dan is dat een ontwerp- of materiaalprobleem, geen onderhoudsprobleem.',
          ],
          why: [
            'Slijtdelen verslijten voorspelbaar en vallen vaak op dezelfde plek uit. Een terugkerend patroon laat zien dat de oorzaak in het ontwerp zit, en dat los je niet op met meer onderhoud.',
          ],
          simpler: [
            'Denk aan schoenen waarvan de zolen steeds op dezelfde plek doorslijten. Dan ligt het niet aan poetsen, maar aan de vorm van de zool. Zo wijst een terugkerende reparatie naar het ontwerp.',
          ],
          ask: ['r1'],
        },
        {
          id: 'lastshot',
          title: 'Het laatste shot meegeven',
          teach: [
            'Als een matrijs van de pers komt, gaan de laatste producten en het aanspuitmateriaal mee naar de gereedschapmakerij: het laatste shot (last-shot sample). De matrijzenmaker bekijkt ze op braam, merkjes en slijtage vóór de volgende order, zodat reparaties op de werkbank gebeuren en niet op de pers tijdens het opstarten.\n\nVoor opslag worden de koelkanalen drooggeblazen en wordt het staal tegen roest beschermd.',
          ],
          why: [
            'De laatste producten laten zien wat de matrijs op het eind van de run heeft. Zo zie je slijtage op de werkbank, terwijl er nog tijd is om te repareren.',
          ],
          simpler: [
            'Denk aan een kassabon die je bewaart om later te zien wat er is misgegaan. Het bewijsstuk is er terwijl je nog kunt terugkijken. Zo laat het laatste shot slijtage zien voor de volgende run.',
          ],
          ask: ['r2'],
        },
        {
          id: 'smed',
          title: 'Intern en extern omstellen',
          teach: [
            'Matrijswissels worden korter met SMED, de methode om werk buiten de stilstand te halen. Intern omstellen is werk dat alleen kan als de pers stilstaat, zoals de matrijs losnemen. Extern omstellen kan terwijl de vorige order nog loopt: de volgende matrijs voorwarmen, slangen klaarleggen, het materiaal drogen.\n\nDe engineer filmt een wissel, klokt elke stap, verschuift intern naar extern en kort dan de rest in. De maatstaf: van laatste goede product tot eerste goede product.',
          ],
          why: [
            'Werk dat de pers niet nodig heeft, hoeft de pers niet te laten stilstaan. Wat extern kan, schuif je naar de tijd dat de vorige order nog loopt.',
          ],
          simpler: [
            'Denk aan een marathon waar de drinkbussen langs de route worden klaargezet terwijl de lopers nog onderweg zijn. Zo hoeft niemand te wachten. Zo werkt extern omstellen terwijl de pers nog draait.',
          ],
          pictures: [
            { id: 'eng.moulding.mouldcare.setup', alt: 'Tabel van intern omstellen, alleen bij stilstand van de pers, en extern omstellen, terwijl de vorige order loopt.' },
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'caps',
          title: 'Onderhoud van een doppenmatrijs',
          example: {
            kind: 'faded',
            text: 'Een 8-voudige matrijs voor doppen draait een cyclus van 12 s, 24 uur per dag, 5 dagen per week: 120 uur. Preventief onderhoud is elke 100.000 shots nodig en haalt de matrijs 8 uur uit de pers.\n\nDat zijn 36.000 shots per week, dus een beurt komt ongeveer elke drie weken. Bij 46 productieweken maakt de matrijs zo’n 1,66 miljoen shots: 16 tot 17 beurten en ruwweg 130 uur perstijd.',
            ask: 'Wat zegt dat over de persuren, en welke aanpak wint het grootste deel terug?',
            reveal: 'Zo’n 130 uur per jaar is perstijd die verdwijnt als elke beurt de pers stilzet. Wie ze bij orderwissels plant, of een reserveset slijtdelen klaar heeft liggen, wint het grootste deel daarvan terug.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Het laatste shot ligt op de bank: braam op holte zes. Hij gaat in onderhoud voor de volgende order.”',
      recall: [
        {
          q: 'Een vorm voor kunststof producten is over een paar dagen toe aan onderhoud. De pers maakt er nu een order mee die morgen klaar is. Wanneer plan je het onderhoud?',
          options: ['Morgen, als de vorm toch uit de pers gaat', 'Nu meteen, midden in de order', 'Zodra er iets aan de vorm kapotgaat', 'Bij de eerstvolgende wissel van de ploeg'],
          answer: 'Morgen, als de vorm toch uit de pers gaat',
          why: 'Voor onderhoud moet de vorm uit de pers. Morgen gebeurt dat toch al, dus kost het geen extra stilstand. Wacht je op een defect, dan staat de pers stil op een moment dat je niet kiest.',
        },
        {
          q: 'Uit het logboek van een matrijs blijkt dat dezelfde schuif (een blok dat opzij beweegt) ongeveer elke 30.000 shots gerepareerd wordt. Wat zegt dat?',
          options: ['Er wordt te vaak onderhoud gedaan', 'De operators zijn slordig bij het onderhoud aan de schuif', 'De shotteller is kapot', 'Een ontwerp- of materiaalprobleem bij de schuif'],
          answer: 'Een ontwerp- of materiaalprobleem bij de schuif',
          why: 'Een reparatie die op een vast interval terugkomt, wijst naar het ontwerp, niet naar het onderhoud.',
        },
        {
          lintOk: 'Keeping a sample for the customer file is a real practice with reference parts.', q: 'Na een order gaat de matrijs naar de gereedschapmakerij, samen met producten van het laatste shot. Waarom gaan die producten mee?',
          options: ['Voor het archief van de klant bij de orderdossiers', 'Om de shots te tellen voor de factuur', 'Om te zien wat vóór de volgende order hersteld moet worden', 'Om de kleur van het materiaal bij de pers te controleren'],
          answer: 'Om te zien wat vóór de volgende order hersteld moet worden',
          why: 'De laatste producten laten braam, merkjes en slijtage zien terwijl er nog tijd is om op de bank te repareren.',
        },
        {
          q: 'Je wilt een matrijs sneller wisselen. Werk dat al kan terwijl de vorige order nog draait, heet extern omstellen. Welke taak hoort daarbij?',
          options: ['De oude matrijs losmaken van de pers', 'De slangen voor de volgende matrijs klaarleggen', 'Het koelwater aansluiten op de nieuwe matrijs in de pers', 'De instellingen testen met de nieuwe matrijs'],
          answer: 'De slangen voor de volgende matrijs klaarleggen',
          why: 'Voor klaarleggen heb je de pers niet nodig, dus die maakt intussen gewoon producten. Losmaken, aansluiten in de pers en testen kan alleen als de vorige order klaar is. Hoe meer werk je vooraf doet, hoe korter de pers stilstaat.',
        },
        {
          q: 'Een matrijs voor doppen krijgt nu elke 100.000 shots onderhoud. Een planner wil daar 200.000 van maken, om de pers meer te kunnen gebruiken. Wat vraag je eerst?',
          options: ['Wat het logboek over slijtage laat zien', 'Wat het uurtarief van de pers dit jaar is', 'Hoe lang de volgende order voor de matrijs duurt', 'Hoeveel holtes de matrijs heeft'],
          answer: 'Wat het logboek over slijtage laat zien',
          why: 'Het interval moet de slijtage volgen. Het logboek en de monsters van het laatste shot laten zien of de matrijs bij het huidige interval nog schoon draait.',
        },
      ],
      practice: [
        {
          q: 'Een matrijs slijt van elk product dat hij maakt en moet af en toe naar de werkplaats. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Op de teller zien dat de matrijs bijna aan onderhoud toe is', 'Het onderhoud plannen aan het eind van de lopende order', 'Dan de matrijs met zijn laatste producten naar de werkplaats brengen', 'Aan die producten zien wat er versleten is, en dat vervangen'],
          why: 'De teller zegt wanneer de matrijs toe is aan onderhoud, en dan kun je het aan het eind van een order plannen. Het laatste shot gaat mee, want daaraan zie je wat er versleten is. Pas dan weet je welke delen je vervangt.',
        },
        {
          q: 'Door het wisselen van een matrijs staat een pers twee uur stil. Je wilt zo veel mogelijk al doen terwijl hij nog aan de vorige order werkt. Welke taken kunnen dan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De volgende matrijs voorwarmen, naast de pers', 'De klemmen van de oude matrijs alvast losser draaien', 'Slangen en gereedschap klaarleggen', 'De kunststof voor de volgende order drogen', 'Het koelwater van de oude matrijs alvast afsluiten'],
          answers: ['De volgende matrijs voorwarmen, naast de pers', 'Slangen en gereedschap klaarleggen', 'De kunststof voor de volgende order drogen'],
          why: 'Wat naast de pers gebeurt, kan vooraf: dat heet extern omstellen. De oude matrijs is nog in gebruik. Draai je zijn klemmen losser terwijl de pers beweegt, dan kan hij loskomen, en dat is levensgevaarlijk. Sluit je zijn koelwater af, dan worden de laatste producten slecht.',
        },
      ],
      situation: {
        scene: 'In een productieoverleg klaagt de manager dat matrijzen steeds midden in een run uitvallen. Zijn voorstel: twee matrijzenmakers erbij aannemen.',
        ask: 'Wat vraag je voordat je instemt?',
        model: 'Voordat we mensen aannemen: vallen de matrijzen uit die volgens hun shotteller aan onderhoud toe waren, of juist matrijzen die net onderhouden zijn? En bewaren we het laatste shot van elke run, zodat de gereedschapmakerij vóór de volgende run repareert in plaats van tijdens?\n\nAls de matrijslogboeken dezelfde reparaties steeds terug laten komen, hebben we ontwerpoplossingen en reserveslijtdelen nodig, geen extra mensen.',
        rubric: [
          'Legt de storingen naast het onderhoudsplan op shots',
          'Vraagt naar het laatste shot en reparaties buiten de pers',
          'Gebruikt patronen in het logboek om te kiezen tussen mensen en oplossingen',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit hoe je matrijsonderhoud plant zodat het de pers niet midden in een run stilzet.',
      terms: [
        { term: 'Slijtdelen', def: 'Matrijsdelen die voorspelbaar slijten, zoals uitwerppennen, afdichtingen en slijtplaten van schuiven.' },
        { term: 'Matrijslogboek', def: 'Het overzicht van elke reparatie, elk vervangen onderdeel en de shotstand van een matrijs.' },
        { term: 'Laatste shot', def: 'De laatste producten en het aanspuitmateriaal van een run, die met de matrijs meegaan ter controle.' },
        { term: 'Intern omstellen', def: 'Omstelwerk dat alleen kan als de pers stilstaat.' },
        { term: 'Extern omstellen', def: 'Omstelwerk dat gebeurt terwijl de vorige order nog loopt.' },
      ],
    },
    {
      id: 'eng.moulding.newmould',
      gist: 'Een nieuwe matrijs duurt tot de eerste proef meestal 10 tot 16 weken; de dure fouten ontstaan vroeg, dus review het ontwerp (DFM) eerst.',
      figure: 'eng.moulding.mould',
      title: 'Een nieuwe matrijs: van ontwerp tot vrijgave',
      pre: [
        {
          q: 'Matrijzen worden in SPI-klassen ingedeeld naar hoe lang ze meegaan. Welke klasse is bedoeld voor een productiematrijs die meer dan een miljoen cycli moet draaien?',
          options: ['Klasse 101', 'Klasse 103', 'Klasse 104', 'Klasse 105'],
          answer: 'Klasse 101',
          why: 'Klasse 101 is de hoogste klasse, gebouwd voor een miljoen cycli of meer.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Vaste stappen en dure fouten',
          teach: [
            'Een nieuwe matrijs doorloopt vaste stappen: een ontwerpreview van het product, offertes en matrijsontwerp, staal bestellen en bewerken, de eerste proeven, correcties, en vrijgave door de klant. Tot de eerste proef duurt het meestal 10 tot 16 weken, plus de correctierondes.\n\nDe dure fouten worden in de eerste twee weken gemaakt: elke productwijziging nadat het staal bewerkt is, kost tijd en geld.',
          ],
          why: [
            'Staal is moeilijk terug te veranderen. Wat in de eerste weken op papier verandert, kost weinig, maar na het bewerken betaal je er tijd en staal voor.',
          ],
          simpler: [
            'Denk aan het bouwen van een boot. Een fout in de tekening ontdek je het goedkoopst op papier. Zit de fout al in het hout, dan moet je opnieuw beginnen. Zo gaat het ook met een matrijs.',
          ],
          pictures: [
            { id: 'eng.moulding.newmould.steps', alt: 'De zes stappen van een nieuwe matrijs, van ontwerpreview van het product tot vrijgave door de klant.' },
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'dfm',
          title: 'DFM en de vulsimulatie',
          model: { id: 'eng.moulding.newmould.dfm', after: 0 },
          teach: [
            'DFM, design for manufacturing, is de review van het productontwerp met matrijzenmaker en spuitgieter voordat er staal bewerkt wordt. Ze kijken naar gelijke wanden, ribben van zo’n 40 tot 60 % van de wand waarop ze staan om inzakken te voorkomen, genoeg lossingshoek zodat het product loskomt, ondersnijdingen die misschien niet nodig zijn, en een aanspuitpunt dat de klant accepteert.\n\nEen vulsimulatie, een computermodel van het vullen, voorspelt de stroming, de plek van bindnaden, de druk en het kromtrekken voordat het staal er is.',
          ],
          why: [
            'Een ontwerpfout laat zich op papier gemakkelijk zien met een matrijzenmaker erbij. Een computermodel laat de stroming zien voordat er staal is.',
          ],
          simpler: [
            'Denk aan een meubelmaker die je ontwerp bekijkt voordat het hout wordt gezaagd. De maker ziet waar het niet te maken is, en zegt het nog op papier. Zo werkt een DFM-review.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'spi',
          title: 'De SPI-klasse',
          teach: [
            'De SPI-klasse legt de verwachte levensduur van de matrijs vast, en daarmee het staal en de bouwkwaliteit. Klasse 101: een miljoen cycli of meer, overal gehard staal. Klasse 102: tot een miljoen. Klasse 103: onder de 500.000. Klasse 104: onder de 100.000. Klasse 105: een prototypematrijs van zo’n 500 cycli.\n\nEen hogere klasse kost meer, maar een matrijs die halverwege de productlevensduur versleten is, moet je twee keer bouwen.',
          ],
          why: [
            'De klasse bepaalt het staal en de bouwkwaliteit en daarmee hoeveel cycli de matrijs aankan. Een matrijs die te vroeg versleten is, moet opnieuw worden gebouwd.',
          ],
          simpler: [
            'Denk aan wandelschoenen en gympen. De wandelschoenen zijn duurder, maar gaan jaren mee. De gympen zijn goedkoper en moeten sneller worden vervangen. Zo hoort bij een SPI-klasse een levensduur.',
          ],
          pictures: [
            { id: 'eng.moulding.newmould.spi', alt: 'Tabel van de SPI-klassen 101 tot 105 en de verwachte levensduur in cycli van elk.' },
          ],
          ask: ['r0'],
        },
        {
          id: 'ppap',
          title: 'T0, T1 en PPAP',
          teach: [
            'T0 is het eerste shot bij de matrijzenmaker, om te zien of de matrijs werkt; T1 is de eerste proef met producten die gemeten worden. In de auto-industrie is de vrijgave PPAP, het production part approval process (AIAG, 4e editie): producten en documenten uit een representatieve productierun, minstens 300 opeenvolgende producten tenzij de klant anders afspreekt, gemaakt met productiegereedschap op productietempo.\n\nHet standaard indieningsniveau vraagt producten plus de volledige documentatie: maatrapport, materiaalcertificaten, capabiliteit en het control plan.',
          ],
          why: [
            'Een run op productietempo met productiegereedschap laat zien wat een proefrun niet laat zien. Een reeks opeenvolgende producten maakt zichtbaar of het proces stabiel is.',
          ],
          simpler: [
            'Denk aan een proefdiner voor een bruiloft: het hele menu, op volle snelheid, met het echte personeel. Pas dan weet je of het werkt. Zo laat een PPAP-run zien of het proces stabiel is.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'manager',
          title: 'Wat een manager weegt',
          teach: [
            'Een manager weegt prijs, levensduur, levertijd en risico. Een goedkopere matrijs van ver weg kan meer correctierondes nodig hebben, en reparaties zijn dan ook ver weg.\n\nGeloofwaardige vragen: welke SPI-klasse offreren we, en dekt de levensduur het volume van het product? Wie betaalt de correcties na T1? Is de PPAP-run gepland op vol tempo, met de echte operators?',
          ],
          why: [
            'Een offerte dekt het staal. Correcties na T1, reparaties ver weg en een korte levensduur kosten later extra, dus de goedkoopste offerte kan over de levensduur de duurste matrijs blijken.',
          ],
          simpler: [
            'Denk aan een goedkope vlucht met dure bijkosten. Je weegt prijs, tijd en risico samen, en niet alleen het ticket. Zo kijkt een manager naar een matrijs.',
          ],
          ask: ['r5'],
        },
        {
          id: 'quotes',
          title: 'Twee offertes voor een matrijs',
          example: {
            kind: 'faded',
            text: 'Een klant heeft 1,5 miljoen producten nodig over de levensduur van het product, uit een 2-voudige matrijs: 750.000 shots. Neem aan dat offerte A, een matrijs in klasse 103, € 45.000 kost en onder de 500.000 cycli meegaat, dus er is een tweede matrijs nodig: € 90.000 in totaal, zo’n 6 cent per product. Offerte B, klasse 101, kost € 75.000 en dekt de hele levensduur: zo’n 5 cent per product.',
            ask: 'Welke offerte kies je, en wat voorkomt de andere keuze nog meer?',
            reveal: 'B: € 0,050 tegen € 0,060 per product, dus € 15.000 minder over de levensduur. B voorkomt ook een tweede T1 en PPAP en het risico van een versleten matrijs halverwege.',
          },
          ask: ['r6'],
        },
      ],
      said: 'Wat engineers zeggen: “Na de DFM gaat het ontwerp op slot. Elke wijziging als het staal eenmaal bewerkt is, kost ons een week en een paar duizend euro.”',
      recall: [
        {
          q: 'Een matrijs kost een bedrag en maakt over zijn levensduur een aantal producten. Hoe reken je de matrijskosten per product?',
          options: ['De prijs delen door het aantal holtes', 'De prijs vermenigvuldigen met het aantal producten', 'De prijs delen door de cyclustijd van de pers', 'De prijs delen door het aantal producten'],
          answer: 'De prijs delen door het aantal producten',
          why: 'Een matrijs van € 50.000 die 500.000 producten maakt, kost 10 cent per product. Maakt hij er maar 50.000, dan is het een euro. Daarom is een dure matrijs bij grote aantallen vaak geen probleem.',
        },
        {
          q: 'Voor de vrijgave van een nieuwe matrijs vraagt een klant uit de auto-industrie een PPAP, met een proefproductie. Hoe groot moet die zijn, als de klant niets anders afspreekt?',
          options: ['Minstens 30 producten uit de gereedschapmakerij', 'Minstens 300 opeenvolgende producten op productietempo', 'Eén perfect product per holte', 'Een volle week productie'],
          answer: 'Minstens 300 opeenvolgende producten op productietempo',
          why: 'Het AIAG PPAP-handboek stelt 300 opeenvolgende producten als standaard.',
        },
        {
          q: 'Een klant wil een nieuw kunststof product laten spuiten. Prijs en aantallen zijn afgesproken. Voordat er staal wordt bewerkt, lopen matrijzenmaker, spuitgieter en klant samen de tekening van het product door. Wat willen ze vooral weten?',
          hint: 'Lees de letters: design for manufacturing. Waarom doe je dat vóór het staal en niet erna?',
          options: ['Hoeveel producten de matrijs in zijn leven moet maken', 'Wat aan het product lastig te spuiten zal zijn', 'Wie de correcties na de eerste proef gaat betalen', 'Welke documenten de klant bij de vrijgave wil zien'],
          answer: 'Wat aan het product lastig te spuiten zal zijn',
          why: 'Een te dikke wand of een rand zonder schuinte verander je op de tekening in een paar minuten. Zit de fout in het staal, dan kost hij weken. De andere punten moet je ook afspreken, maar daar heb je de producttekening niet voor nodig. Dit heet een DFM-review: design for manufacturing.',
        },
        {
          q: 'Een matrijzenmaker laat op de computer kunststof in een ontworpen matrijs stromen, voordat er staal wordt bewerkt. Wat komt hij zo te weten?',
          hint: 'Denk aan wat er mis kan gaan terwijl kunststof de holte vult en daarna afkoelt.',
          options: ['Hoe lang de matrijs meegaat voordat het staal slijt', 'Waar het product naden krijgt en krom kan trekken', 'Hoe zwaar je het product later mag belasten', 'Hoeveel het gewicht per product gaat schommelen'],
          answer: 'Waar het product naden krijgt en krom kan trekken',
          why: 'De vulsimulatie rekent uit hoe de kunststof stroomt en afkoelt. Je ziet dus vooraf waar twee stromen een naad vormen en waar het product kromtrekt. Hoeveel belasting het aankan, vraagt een sterkteberekening, en hoeveel het gewicht schommelt, meet je pas op de pers.',
        },
        {
          lintOk: 'Maintenance after a year is where the costs are felt, so it is easily taken for where the mistakes are made.', q: 'Een fabriek laat een nieuwe stalen vorm maken voor een kunststof product. De projectleider wil weten in welke fase de fouten worden gemaakt die later duur uitpakken. Welke fase is dat meestal?',
          options: ['De eerste dag dat de productie draait', 'De proefrun bij de klant, op volle snelheid', 'Het begin, voordat er staal wordt gesneden', 'Het eerste onderhoud, na een jaar draaien'],
          answer: 'Het begin, voordat er staal wordt gesneden',
          why: 'Op papier verander je een ontwerp in een uur. Zit de fout eenmaal in het staal, dan kost dezelfde wijziging weken en veel geld. De fouten die later duur worden, maak je dus in die eerste weken.',
        },
        {
          lintOk: 'The steel is a sensible question about a mould, only it does not show the cost of corrections far away.', q: 'Een matrijs van een maker ver weg is veel goedkoper dan die van een maker dichtbij. Volgens beide offertes gaat hij even lang mee, en de verzending is inbegrepen. Welke vraag laat het best zien wat hij echt gaat kosten?',
          options: ['Wat kost het staal dat hij gebruikt?', 'Wat kost een tweede matrijs bij hem?', 'Wat kost een extra set reservedelen?', 'Wat kost een correctie na de proef?'],
          answer: 'Wat kost een correctie na de proef?',
          why: 'Na de eerste proef volgen bijna altijd correcties. Bij een maker ver weg betekent elke ronde extra tijd en kosten, dus daar kan het prijsvoordeel verdwijnen. Vraag ook wie dat betaalt. Reservedelen kosten bij beide makers iets, en de staalprijs zit al in de offerte.',
        },
        {
          q: 'Een matrijs hoeft in zijn hele leven maar 200.000 producten te maken. Offerte A: klasse 103 (voor minder dan 500.000 cycli), € 45.000. Offerte B: klasse 101 (een miljoen cycli of meer), € 75.000. Welke kies je?',
          options: ['Offerte A: de klasse gaat lang genoeg mee en is goedkoper', 'Offerte B: de hoogste klasse is de veilige keuze hier', 'Geen van beide: de matrijs moet halverwege opnieuw', 'Allebei: ze kosten per stuk evenveel'],
          answer: 'Offerte A: de klasse gaat lang genoeg mee en is goedkoper',
          why: 'Een matrijs in klasse 103 is gemaakt voor minder dan 500.000 cycli, ruim genoeg voor dit volume. Het staal van klasse 101 zou worden betaald maar niet gebruikt.',
        },
      ],
      practice: [
        {
          q: 'Een klant wil een nieuw kunststof product laten maken. Zet de stappen naar een goedgekeurde matrijs in de goede volgorde.',
          kind: 'order',
          items: ['Het productontwerp nakijken op spuitbaarheid', 'Offertes vragen en de matrijs ontwerpen', 'Het staal voor de ontworpen matrijs bewerken', 'Proeven draaien en de matrijs corrigeren', 'De klant geeft de producten vrij'],
          why: 'Een fout in het productontwerp los je op papier op, dus nakijken komt vóór de matrijs. Staal bewerken kan pas met een matrijsontwerp. Proeven kan pas met een matrijs. En de klant keurt producten goed, dus die moeten er eerst zijn.',
        },
        {
          q: 'Een goedkope vorm slijt snel, een dure gaat lang mee. Daarom hebben vormen een klasse, die zegt hoe vaak je ze kunt vullen en leegmaken. Welke klasse past bij welk gebruik?',
          kind: 'match',
          pairs: [
            ['Klasse 101', 'Een miljoen keer of vaker'],
            ['Klasse 103', 'Een paar honderdduizend keer, onder de 500.000'],
            ['Klasse 104', 'Een kleinere serie, onder de 100.000 keer'],
            ['Klasse 105', 'Een proef van zo’n 500 keer'],
          ],
          why: 'Een matrijs voor een miljoen producten is van gehard staal en kost veel. Heb je er maar 500 nodig om iets uit te proberen, dan is een eenvoudige matrijs genoeg. Vraag dus eerst hoeveel producten hij in zijn hele leven moet maken.',
        },
      ],
      situation: {
        scene: 'Bij de kick-off van een nieuw product presenteert inkoop de goedkoopste matrijsofferte: een matrijs in klasse 103 uit het buitenland. Het product is gepland voor 5 jaar met 400.000 stuks per jaar, uit een 2-voudige matrijs.',
        ask: 'Wat vraag je?',
        model: 'Vijf jaar met 400.000 is twee miljoen producten, een miljoen shots uit twee holtes. Een matrijs in klasse 103 is gebouwd voor onder de 500.000 cycli, dus we hebben er zo’n twee nodig.\n\nKunnen we de offertes vergelijken op kosten per product over de hele levensduur, inclusief een tweede matrijs, extra correctierondes en reparaties op afstand? En wie betaalt de correcties na T1?',
        rubric: [
          'Rekent het volume over de levensduur om naar shots en legt dat naast de SPI-klasse',
          'Vergelijkt op kosten per product over de levensduur, niet op prijs',
          'Vraagt wie de correcties na T1 betaalt',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit waarom de goedkoopste matrijsofferte niet altijd de goedkoopste matrijs is.',
      terms: [
        { term: 'DFM', def: 'Design for manufacturing: het productontwerp met matrijzenmaker en spuitgieter doorlopen voordat er staal bewerkt wordt.' },
        { term: 'Vulsimulatie', def: 'Een computermodel van het vullen dat stroming, bindnaden, druk en kromtrekken voorspelt.' },
        { term: 'SPI-klasse', def: 'Een indeling van matrijzen naar verwachte levensduur, van klasse 101 (een miljoen cycli of meer) tot 105 (prototype).' },
        { term: 'T0', def: 'Het eerste shot van een nieuwe matrijs bij de matrijzenmaker, om te zien of hij werkt.' },
        { term: 'PPAP', def: 'Production part approval process: de vrijgave van een onderdeel in de auto-industrie, met documenten en producten uit een productierun.' },
      ],
    },
  ],
};

// Toetsbank perf.behaviour (Nederlands), CONCEPT: niet aangesloten op de app. Id’s b1, b2, ... nooit hergebruiken; een vervallen item gaat in retired.
export default {
  items: [
    {
      id: 'b1',
      topic: 'target',
      level: 1,
      source: {
        lesson: 'perf.behaviour.attention',
        quote: 'Mensen doen hun werk en volgen wat de leiding belangrijk lijkt te vinden.'
      },
      q: 'Een hotel telt sinds kort de schoongemaakte kamers per dienst. Sindsdien meldt Fatou, die daar schoonmaakt, geen kapotte lampen meer. Haar chef vindt dat ze de telling bespeelt. Wat zeg jij?',
      options: [
        '“Ze speelt met het cijfer. Spreek haar er onder vier ogen op aan.”',
        '“Ze heeft te weinig uitleg gehad over hoe de telling werkt.”',
        '“Ze doet wat nu lijkt te tellen. Melden valt buiten de telling.”',
        '“Het komt niet door de telling, want die gaat niet over lampen.”'
      ],
      answer: '“Ze doet wat nu lijkt te tellen. Melden valt buiten de telling.”',
      why: 'De dag werd niet langer, dus Fatou kiest wat zichtbaar telt. Dat is geen vals spelen. Juist omdat lampen niet in de telling zitten, kan het melden wegzakken.'
    },
    {
      id: 'b2',
      topic: 'target',
      level: 1,
      source: {
        lesson: 'perf.behaviour.attention',
        quote: 'Dat een cijfer zonder geld ook aandacht trekt, is aannemelijk, maar minder goed bewezen.'
      },
      q: 'Een wasserij wil gevouwen lakens per uur op het bord, zonder geld eraan. De chef zegt: “Dan verandert er toch niets?” Wat antwoord je?',
      options: [
        '“Het kan wel iets verschuiven, al is dat minder goed bewezen.”',
        '“Klopt, zonder geld gebeurt er niets, dus hang het gerust op.”',
        '“Er verschuift zeker iets, want dat is ook zonder geld bewezen.”',
        '“Waarschijnlijk niet, al is dat zonder geld minder goed onderzocht.”'
      ],
      answer: '“Het kan wel iets verschuiven, al is dat minder goed bewezen.”',
      why: 'Zonder geld kan de aandacht ook verschuiven, maar het hoeft niet: het sterkste onderzoek gaat over werk met geld eraan. “Niets” en “zeker” zeggen allebei meer dan je weet.'
    },
    {
      id: 'b3',
      topic: 'target',
      level: 1,
      source: {
        lesson: 'perf.behaviour.attention',
        quote: 'Kun je dat missen, prima. Kun je het niet missen, spreek dan af hoe je het in de gaten houdt.'
      },
      q: 'Een drukkerij gaat orders per dag tellen. Drukkers verwachten minder tijd voor twee dingen: oude proefdrukken ordenen en melden dat inkt bijna op is. De chef kan het eerste missen, het tweede niet. Wat adviseer je?',
      options: [
        'Starten en afspreken hoe je het melden van inkt in de gaten houdt',
        'Wachten met tellen tot iemand anders beide taken heeft overgenomen',
        'Starten en voor allebei de taken een eigen cijfer op het bord zetten',
        'Starten, want de drukkers weten dat inkt melden bij het werk hoort'
      ],
      answer: 'Starten en afspreken hoe je het melden van inkt in de gaten houdt',
      why: 'Wat je kunt missen, laat je gaan. Voor wat je niet kunt missen, spreek je af hoe je het in de gaten houdt. Soms is zelf kijken al genoeg.'
    },
    {
      id: 'b4',
      topic: 'target',
      level: 1,
      source: {
        lesson: 'perf.behaviour.attention',
        quote: 'Je loopt een ochtend mee en ziet ook wat minder tijd krijgt.'
      },
      q: 'Een kwekerij telt sinds drie weken de gestekte potjes per uur, en het aantal is gestegen. Je wilt weten wat daardoor minder tijd krijgt. Wat doe je?',
      options: [
        'Het aantal potjes per medewerker naast elkaar zetten',
        'Een ochtend meelopen en kijken wat er nu blijft liggen',
        'In het systeem nazien of het aantal potjes blijft stijgen',
        'Wachten tot een klant over zieke planten komt klagen'
      ],
      answer: 'Een ochtend meelopen en kijken wat er nu blijft liggen',
      why: 'Wat minder tijd krijgt, staat niet in de telling. Je ziet het door zelf te kijken. Potjes vergelijken zegt alleen iets over het getelde werk.'
    },
    {
      id: 'b5',
      topic: 'target',
      level: 2,
      source: {
        lesson: 'perf.behaviour.gaming',
        quote: 'de krenten uit de pap halen (cherry-picking), de makkelijke klussen doen om een aantal te halen en de lastige laten liggen'
      },
      q: 'Een woningcorporatie wil 90% van de reparaties binnen tien dagen klaar. Dat lukt, maar huurders klagen meer: monteurs doen de snelle klussen eerst. Welk cijfer erbij laat zien wat blijft liggen?',
      options: [
        'Het aantal reparatieverzoeken dat per maand binnenkomt',
        'De leeftijd van de oudste reparatie die nog openstaat',
        'De gemiddelde kosten van een reparatie in die maand',
        'Het aandeel reparaties dat in één bezoek klaar is'
      ],
      answer: 'De leeftijd van de oudste reparatie die nog openstaat',
      why: 'Als de snelle klussen voorgaan, blijven de lastige wachten. De leeftijd van de oudste open reparatie maakt die zichtbaar. Wat binnenkomt en wat het kost, zegt niets over wachten; klaar in één bezoek gaat over wat wel is gedaan.'
    },
    {
      id: 'b6',
      topic: 'target',
      level: 2,
      source: {
        lesson: 'perf.behaviour.gaming',
        quote: 'Een verkeerde prikkel (perverse incentive) is een beloning die het tegenovergestelde uitlokt van wat je wilde.'
      },
      q: 'Een ziekenhuis beloont afdelingen voor elke patiënt die vóór 10.00 uur naar huis gaat, voor betere zorg en doorstroming. Welke bevinding wijst het sterkst op een verkeerde prikkel?',
      options: [
        'Het aantal ontslagen vóór 10.00 uur steeg met een derde',
        'Afdelingen vragen om de beloning ook in het weekend te geven',
        'Patiënten liggen gemiddeld een halve dag korter op de afdeling',
        'Meer patiënten komen binnen een week weer terug op de afdeling'
      ],
      answer: 'Meer patiënten komen binnen een week weer terug op de afdeling',
      why: 'Een verkeerde prikkel lokt het tegenovergestelde uit van wat je wilde. Patiënten die snel terugkomen, wijzen op slechtere zorg. Meer vroege ontslagen laten zien dat de beloning werkt, en korter liggen kan goed of slecht zijn.'
    },
    {
      id: 'b7',
      topic: 'target',
      level: 2,
      source: {
        lesson: 'perf.behaviour.gaming',
        quote: 'Werk of fouten net buiten de gemeten periode schuiven.'
      },
      chart: 'perf.behaviour.test.chats',
      q: 'Een helpdesk moet per dag 80% van de chats op tijd beantwoorden. De grafiek telt de dagen per score. Welke verklaring past het best bij dit beeld?',
      options: [
        'Op drukke dagen gaan de chats op volgorde van binnenkomst',
        'Een nieuwe zoekfunctie maakt sinds kort het antwoorden iets sneller',
        'Op rustige dagen is er voor een chat meestal wat meer tijd over',
        'Komt een dag net tekort, dan tellen lastige chats pas morgen mee'
      ],
      answer: 'Komt een dag net tekort, dan tellen lastige chats pas morgen mee',
      why: 'Er zijn weinig dagen net onder de 80 en veel erop. Dat past bij iets wat pas gebeurt als de 80 net niet gehaald wordt. De andere drie verklaren geen gat vlak onder de grens. Het blijft een vermoeden: ga het navragen.'
    },
    {
      id: 'b8',
      topic: 'target',
      level: 2,
      source: {
        lesson: 'perf.behaviour.gaming',
        quote: 'verander dan de maatstaf en zet er een tweede cijfer naast dat de bijwerking laat zien'
      },
      chart: 'perf.behaviour.test.returns',
      q: 'Vier ploegen kregen in week 7 een bonus op klussen per dag, en bij alle vier steeg dat aantal. Bij welke ploeg laat het tweede cijfer een mogelijke bijwerking van de bonus zien?',
      options: [ 'A', 'B', 'C', 'D' ],
      answer: 'C',
      why: 'Bij C lopen de herbezoeken vanaf week 7 op: meer klussen, maar vaker terugkomen. A was al hoog en bleef gelijk, B daalt juist, en de piek bij D kwam vóór de bonus.'
    },
    {
      id: 'b9',
      topic: 'target',
      level: 3,
      source: {
        lesson: 'perf.behaviour.campbell',
        quote: 'Bedank mensen voor het aantal in plaats van het te bestraffen.'
      },
      q: 'Een bouwbedrijf wil dat voormannen zelf gevonden fouten direct melden. De directeur stelt voor: elk kwartaal een bonus voor de bouwplaats met de minste meldingen. Welke reactie past het best?',
      options: [
        '“Vergelijk per 1.000 gewerkte uren, dan is de bonus eerlijk.”',
        '“Goed idee, en bedank de winnende plaats ook in het overleg.”',
        '“Geen bonus op weinig meldingen. Bedank en leer van de fouten.”',
        '“Geen bonus, wel een ranglijst, dan kunnen de plaatsen vergelijken.”'
      ],
      answer: '“Geen bonus op weinig meldingen. Bedank en leer van de fouten.”',
      why: 'Een bonus voor de minste meldingen beloont zwijgen, en dan verlies je wat je kon leren. Vergelijken per uur laat die prikkel staan, en een ranglijst maakt van melden een wedstrijd.'
    },
    {
      id: 'b10',
      topic: 'target',
      level: 3,
      source: {
        lesson: 'perf.behaviour.campbell',
        quote: 'hoe meer een cijfer wordt gebruikt voor belangrijke besluiten, hoe meer het bloot staat aan druk om het te vervalsen'
      },
      q: 'Een softwarebedrijf gebruikt het aantal open bugs per ontwikkelaar in het halfjaargesprek. Na drie maanden is dat gehalveerd, maar klanten zien dezelfde fouten terugkomen. Wat laat dit het waarschijnlijkst zien?',
      options: [
        'Fouten worden sneller opgelost en de klantmeldingen lopen achter',
        'Het cijfer daalt onder druk: bugs gaan dicht zonder oplossing',
        'Klanten melden fouten nu vaker, dus lijken het er meer te zijn',
        'De ontwikkelaars missen een training in het herstellen van fouten'
      ],
      answer: 'Het cijfer daalt onder druk: bugs gaan dicht zonder oplossing',
      why: 'Hangt een beoordeling aan een cijfer, dan wordt de verleiding groot om bugs te sluiten die niet opgelost zijn. Het cijfer beweegt en het werk erachter lijdt. Sneller oplossen zou de klachten ook verlagen.'
    },
    {
      id: 'b11',
      topic: 'target',
      level: 3,
      source: {
        lesson: 'perf.behaviour.campbell',
        quote: 'en hoe meer het juist het werk verstoort dat het moest volgen'
      },
      kind: 'best',
      q: 'Een schoolbestuur geeft docenten extra salaris naar het percentage geslaagden. Dat stijgt van 78% naar 91%. Wat is het beste bewijs dat ook het werk zelf slechter werd?',
      options: [
        'Docenten zeggen dat ze minder tijd geven aan de stof buiten het examen',
        'Het percentage geslaagden steeg hier veel sneller dan in de rest van het land',
        'Het examen viel dit jaar in heel het land iets makkelijker uit',
        'Op een onafhankelijke toets scoren leerlingen nu lager dan vroeger'
      ],
      answer: 'Op een onafhankelijke toets scoren leerlingen nu lager dan vroeger',
      close: 'Docenten zeggen dat ze minder tijd geven aan de stof buiten het examen',
      why: 'Lagere scores op een onafhankelijke toets tonen dat leerlingen minder leerden terwijl het cijfer steeg: het werk zelf is vervormd. Wat docenten zeggen wijst dezelfde kant op, maar laat nog niet zien wat het met leerlingen doet.'
    },
    {
      id: 'b12',
      topic: 'target',
      level: 3,
      source: {
        lesson: 'perf.behaviour.campbell',
        quote: 'Vraag dus wat er gebeurt als iemand iets meldt.'
      },
      chart: 'perf.behaviour.test.buses',
      q: 'Een busbedrijf zet sinds kort de gemelde gebreken per chauffeur op een ranglijst, de minste bovenaan. De garagechef laat je deze cijfers zien. Wat zeg je?',
      options: [
        '“Misschien wordt er minder gemeld. Vraag hoe het melden nu voelt.”',
        '“Waarschijnlijk zijn de bussen beter: er zijn minder gebreken.”',
        '“Misschien repareert de garage slechter. Begin bij de monteurs.”',
        '“Misschien helpt een bonus voor chauffeurs die blijven melden.”'
      ],
      answer: '“Misschien wordt er minder gemeld. Vraag hoe het melden nu voelt.”',
      why: 'Minder meldingen en meer pech samen wijzen eerder op stilte dan op betere bussen. De ranglijst maakt melden duur, dus daar vraag je naar. Een bonus op meldingen maakt er een nieuwe wedstrijd van.'
    },
    {
      id: 'b37',
      topic: 'target',
      level: 3,
      source: { lesson: 'perf.behaviour.campbell', quote: 'Zeg het alleen als het klopt.' },
      q: 'Een werkplaatschef vraagt je de lassers te vertellen dat hun zelf gevonden lasfouten alleen om van te leren worden geteld. In januari wil hij ze in de beoordeling zetten. Wat doe je?',
      options: [
        'Het zeggen, en in januari uitleggen dat de plannen veranderd zijn',
        'Dat niet zeggen, en vragen of het echt buiten de beoordeling kan',
        'Het zeggen, want dan beginnen de lassers er eerlijker mee',
        'Niets over het doel zeggen en de fouten gewoon laten tellen'
      ],
      answer: 'Dat niet zeggen, en vragen of het echt buiten de beoordeling kan',
      why: '“Alleen om te leren” zeg je alleen als het klopt. Komt het cijfer later toch in de beoordeling, dan gelooft niemand je de volgende keer. Niets zeggen over het doel houdt hetzelfde achter.'
    },
    {
      id: 'b13',
      topic: 'target',
      level: 4,
      source: { lesson: 'perf.behaviour.redesign', quote: 'Maak die waarneembaar en vooraf bekend' },
      q: 'Een linnenverhuurder gaat als proef per ploeg de gevouwen setjes per uur tellen. De angst is dat vlekken gemist worden. Vooraf spreek je af wanneer de proef eerder stopt. Welke afspraak is het beste?',
      options: [
        'Vindt de ploegchef dat er te veel vlekken gemist worden, dan stopt hij de proef',
        'Is het aantal setjes per uur na twee weken niet gestegen, dan stopt de ploegchef de proef',
        'Komt meer dan 1 op de 20 setjes terug met vlekken, dan stopt de ploegchef de proef',
        'Komen er klachten over vlekken, dan bespreken ploeg en chef die na zes weken'
      ],
      answer: 'Komt meer dan 1 op de 20 setjes terug met vlekken, dan stopt de ploegchef de proef',
      why: 'Een stopregel noemt iets wat je kunt waarnemen, vooraf bekend, en wie beslist. “Te veel” kun je achteraf betwisten, het aantal per uur bewaakt de vlekken niet, en pas na zes weken praten is niet tussentijds stoppen.'
    },
    {
      id: 'b14',
      topic: 'target',
      level: 4,
      source: {
        lesson: 'perf.behaviour.redesign',
        quote: 'Vraag het hun vóór de start. Zij kennen de achterdeuren die jij niet ziet'
      },
      kind: 'order',
      q: 'Een kaasmakerij wil de gekeerde kazen per uur op het bord. Jij mag de invoering begeleiden. Zet de stappen in volgorde.',
      items: [
        'Vraag de kaasmakers met welke trucs het cijfer te halen is',
        'Kies welke controle je tegen de ergste trucs zet',
        'Zet cijfer en controle op één pagina en laat de ploeg tegenspreken',
        'Draai de proef met één ploeg tot de einddatum',
        'Kies na de proef samen: houden, aanpassen of stoppen'
      ],
      why: 'De trucs bepalen welke controle je ernaast zet. Die komt op de pagina, die de ploeg vóór de start kan aanvechten. Pas na de proef valt er iets te kiezen.'
    },
    {
      id: 'b15',
      topic: 'reward',
      level: 1,
      source: {
        lesson: 'perf.behaviour.fine',
        quote: 'Met de boete leek het een extra dienst met een prijs: je betaalt en het mag.'
      },
      q: 'Een aannemer vraagt nu €2 per dag voor gereedschap dat te laat terugkomt. Welke opmerking van een timmerman laat zien dat de boete als een prijs is gaan voelen?',
      options: [
        '“Dan breng ik hem op tijd, want dat geld is me te zonde.”',
        '“Wat een onzin, ik schrijf gereedschap niet meer in de lijst.”',
        '“Prima, ik betaal die twee euro en houd de boor nog een dag.”',
        '“O, dat kost nu geld? Dat had niemand mij nog verteld.”'
      ],
      answer: '“Prima, ik betaal die twee euro en houd de boor nog een dag.”',
      why: 'Wie betaalt om iets langer te houden, ziet te laat zijn als een dienst die hij mag kopen. Op tijd brengen is juist het gehoopte effect; de andere twee zijn verzet of onbekendheid.'
    },
    {
      id: 'b16',
      topic: 'reward',
      level: 1,
      source: {
        lesson: 'perf.behaviour.fine',
        quote: 'Ongeveer de helft daarvan kwam doordat er bekwamere mensen kwamen en bleven.'
      },
      q: 'Bij een bedrijf dat autoruiten vervangt gaf betalen per geplaatste ruit 44% meer werk per monteur. Een klant leest dat en zegt: “Dus mijn huidige ploeg gaat straks 44% meer doen.” Wat zeg je?',
      options: [
        '“Reken daar niet op: zowat de helft kwam doordat de ploeg veranderde.”',
        '“Dat klopt wel, zolang je werk kiest dat goed te tellen is.”',
        '“Reken op meer, want geld werkt sterker bij een vaste ploeg.”',
        '“Dat cijfer zegt niets, want stukloon verlaagt de kwaliteit.”'
      ],
      answer: '“Reken daar niet op: zowat de helft kwam doordat de ploeg veranderde.”',
      why: 'In die studie kwam ongeveer de helft van de stijging doordat bekwamere mensen kwamen en bleven. Met dezelfde ploeg mag je dat deel niet verwachten.'
    },
    {
      id: 'b17',
      topic: 'reward',
      level: 1,
      source: {
        lesson: 'perf.behaviour.fine',
        quote: 'wie een ruit fout plaatste, moest hem in eigen tijd overdoen'
      },
      q: 'Een bedrijf dat autoruiten vervangt ging per ruit betalen, en er kwam meer werk uit. Een aannemer wil daarom zijn timmerlieden per geplaatste deur betalen. Welke vraag helpt het meest om te zien of dat hier ook kan?',
      options: [
        'Wie doet een scheve deur over, en in wiens tijd gebeurt dat?',
        'Vinden de timmerlieden het bedrag per deur hoog genoeg?',
        'Hoeveel deuren zet de snelste timmerman nu op een dag?',
        'Betalen andere aannemers in de buurt ook al per deur?'
      ],
      answer: 'Wie doet een scheve deur over, en in wiens tijd gebeurt dat?',
      why: 'Bij de autoruiten was het werk goed te tellen, en wie fout plaatste, deed het in eigen tijd over. Waar kwaliteit niet vanzelf bewaakt is, mag je die uitkomst niet verwachten.'
    },
    {
      id: 'b18',
      topic: 'reward',
      level: 2,
      source: {
        lesson: 'perf.behaviour.bonusread',
        quote: 'Voor een ploeg die er al ruim boven zit niet.'
      },
      q: 'Een installatieploeg krijgt een vast bedrag bij 40 geplaatste slimme meters in een maand, anders niets. Op de 24e staan ze op 46. Wat doet de regeling nu nog?',
      options: [
        'Veel: de ploeg wil de maand zo hoog mogelijk afsluiten',
        'Weinig: een extra meter levert deze maand geen geld meer op',
        'Niets meer, want de ploeg zal de rest van de maand stilvallen',
        'Ze lokt nu uit dat de ploeg de snelste klussen eerst kiest'
      ],
      answer: 'Weinig: een extra meter levert deze maand geen geld meer op',
      why: 'Boven een alles-of-nietsgrens telt een extra meter niet mee voor het geld. Dat betekent niet dat mensen stoppen met werken; alleen de regeling duwt niet meer.'
    },
    {
      id: 'b19',
      topic: 'reward',
      level: 2,
      source: {
        lesson: 'perf.behaviour.bonusread',
        quote: 'Vraag het de mensen zelf: “Wat bepaalt dit cijfer in een gewone week?”'
      },
      q: 'Een bakkerij betaalt de nachtploeg een bonus als winkels hun brood op tijd hebben. Een vervoerder brengt het rond. Wat is je beste eerste stap?',
      options: [
        'De manager uitleggen dat de ploeg de levertijd niet in de hand heeft',
        'De manager voorstellen het bedrag te verhogen als prikkel',
        'De vervoerder vragen of hij ook aan de bonus wil meedoen',
        'De bakkers vragen waardoor brood soms te laat aankomt'
      ],
      answer: 'De bakkers vragen waardoor brood soms te laat aankomt',
      why: 'Eerst hoor je wat de bakkers zelf kunnen sturen, zoals op tijd klaarzetten. Blijkt het vooral van buiten te komen, dan zeg je dat tegen de manager. Zeg je dat nu al, dan is het een gok: de bakkers weten het beste wat de tijd bepaalt.'
    },
    {
      id: 'b20',
      topic: 'reward',
      level: 2,
      source: {
        lesson: 'perf.behaviour.bonusread',
        quote: 'Dit volgt uit de regel zelf. Wat mensen echt doen, moet je op de vloer nakijken.'
      },
      q: 'Een brouwerijploeg krijgt een bonus bij genoeg vaten per maand. Jij voorspelt dat ze lastige vaten naar de volgende maand schuiven als ze net onder de grens staan. De manager zegt: “Dus dat doen ze al. Ik spreek ze erop aan.” Wat zeg je?',
      options: [
        '“Het is een vermoeden op basis van de regeling. Laten we eerst gaan kijken.”',
        '“Doe dat vooral snel, dan stopt het nog voor de maand om is.”',
        '“Het is een vermoeden op basis van de regeling. Pas de grens alvast aan.”',
        '“Wacht tot het kwartaal om is, dan zie je het in de cijfers.”'
      ],
      answer: '“Het is een vermoeden op basis van de regeling. Laten we eerst gaan kijken.”',
      why: 'Je voorspelling komt uit de regeling, niet van de vloer. Iemand aanspreken op iets wat je niet zag, is onterecht. Eerst kijk je wat er echt gebeurt.'
    },
    {
      id: 'b21',
      topic: 'reward',
      level: 3,
      source: {
        lesson: 'perf.behaviour.recognise',
        quote: 'Los je iets op, zeg dan dat het door hun melding komt.'
      },
      q: 'Een inpakploeg meldde vaak dat de sealmachine haperde. De manager heeft die laten vervangen en vraagt jou wat hij er het beste bij kan zeggen. Wat raad je aan?',
      options: [
        '“Met deze nieuwe machine kan de achterstand nu snel weg.”',
        '“De directie investeert in jullie, dat mag best gezegd.”',
        '“De technische dienst zag dat de oude versleten was.”',
        '“Jullie bleven het melden, daarom staat er nu een andere.”'
      ],
      answer: '“Jullie bleven het melden, daarom staat er nu een andere.”',
      why: 'Zo zien mensen dat melden iets oplevert. De andere zinnen maken er een eis of reclame van, of geven de eer aan iemand anders.'
    },
    {
      id: 'b22',
      topic: 'reward',
      level: 3,
      source: {
        lesson: 'perf.behaviour.recognise',
        quote: 'Een beloning voorspelt vooral hoeveel iemand doet.'
      },
      q: 'Een kliniek wil schoonmakers per gereinigde kamer gaan betalen, om minder infecties te krijgen. Wat kun je verwachten, op grond van onderzoek naar belonen?',
      options: [
        'Het stuurt op schonere kamers, want geld maakt zorgvuldiger',
        'Het doet weinig, want werkplezier weegt bij schoonmaken het zwaarst',
        'Het stuurt vooral op meer kamers, niet vanzelf op schonere kamers',
        'Het verlaagt de kwaliteit, want betalen maakt het werk minder leuk'
      ],
      answer: 'Het stuurt vooral op meer kamers, niet vanzelf op schonere kamers',
      why: 'Veel studies samen laten zien dat een beloning vooral voorspelt hoeveel iemand doet. De kliniek wil kwaliteit, en die volgt daar niet uit. Dat geld en plezier elkaar moeten bijten, is niet gezegd.'
    },
    {
      id: 'b23',
      topic: 'reward',
      level: 3,
      source: {
        lesson: 'perf.behaviour.recognise',
        quote: 'Daarna zakte de productie na het geld zelfs onder het oude niveau, na het compliment niet.'
      },
      q: 'Een snoepfabriek gaf een maand lang een geldbonus. Sinds die stopte, is de productie lager dan vóór de bonus. De manager zegt: “Ze zijn gemakzuchtig geworden.” Wat zeg je?',
      options: [
        '“Het kan ook door het stoppen komen. In één fabriek was dat zo.”',
        '“Klopt, na een bonus gaan mensen doorgaans minder hun best doen.”',
        '“Misschien lag de bonus te laag; een hogere haalt het terug.”',
        '“Dat kan de bonus niet zijn, want die is al een tijdje voorbij.”'
      ],
      answer: '“Het kan ook door het stoppen komen. In één fabriek was dat zo.”',
      why: 'In één fabriek zakte de productie na een geldbeloning van een dag onder het oude niveau. Hier liep de bonus een maand, dus het kan, maar een bewijs is het niet. “Gemakzuchtig” is een oordeel zonder dat je iets hebt nagevraagd.'
    },
    {
      id: 'b24',
      topic: 'reward',
      level: 4,
      source: {
        lesson: 'perf.behaviour.payround',
        quote: 'Over loon gaan de werkgever en HR. De cao en de ondernemingsraad kunnen daar grenzen aan stellen.'
      },
      kind: 'match',
      q: 'Een zuivelfabriek denkt aan een bonus op een cijfer dat jij hebt opgezet. Koppel elke partij aan haar deel.',
      pairs: [
        [ 'De werkgever en HR', 'Beslissen over het loon' ],
        [ 'De cao en de ondernemingsraad', 'Kunnen grenzen stellen aan wat mag' ],
        [ 'Jij als consultant', 'Vertelt hoe sterk het cijfer is' ],
        [ 'Je eigen projectleider', 'Helpt als je twijfelt over je opdracht' ]
      ],
      why: 'Het loon is van de werkgever en HR, binnen grenzen. Jij brengt kennis van het cijfer, en twijfel over je opdracht leg je bij je projectleider.'
    },
    {
      id: 'b25',
      topic: 'reward',
      level: 4,
      source: {
        lesson: 'perf.behaviour.payround',
        quote: 'Zeg het als verwachting, niet als zekerheid.'
      },
      kind: 'best',
      q: 'HR van een meubelmaker overweegt een bonus op afgeleverde kasten zonder klacht. Ze vragen: “Gaan ze het cijfer bespelen?” Wat is je beste antwoord?',
      options: [
        '“Dat weet niemand vooraf. Een proef zonder geld laat eerst zien of het cijfer klopt.”',
        '“Ik verwacht dat lastige orders blijven liggen. Zeker weet ik het niet.”',
        '“Ja, dat gaat vast gebeuren zodra er geld aan het cijfer hangt.”',
        '“Nee, dit zijn vakmensen, zij zullen er eerlijk mee omgaan.”'
      ],
      answer: '“Ik verwacht dat lastige orders blijven liggen. Zeker weet ik het niet.”',
      close: '“Dat weet niemand vooraf. Een proef zonder geld laat eerst zien of het cijfer klopt.”',
      why: 'Jij kent het cijfer, dus jouw verwachting helpt HR kiezen, als je erbij zegt dat het geen zekerheid is. Alleen een proef voorstellen is verstandig, maar houdt achter wat jij al ziet.'
    },
    {
      id: 'b26',
      topic: 'red',
      level: 1,
      source: {
        lesson: 'perf.behaviour.hidden',
        quote: 'In een kleine interviewstudie (Milliken en collega’s, 2003, 40 medewerkers) werd het vaakst genoemd'
      },
      q: 'Een lasser meldt een scheve maat niet. Je collega zegt: “Uit onderzoek blijkt dat mensen vooral zwijgen uit angst, dus hij is bang.” Wat zeg je?',
      options: [
        '“Dan stellen we hem gerust, want angst is meestal de reden.”',
        '“Een vakman is niet snel bang, dus hij zal moedeloos zijn.”',
        '“Dan hoort zijn chef te beloven dat er niemand boos wordt.”',
        '“Dat zegt wat vaak speelt, niet wat hém tegenhoudt. Vraag het.”'
      ],
      answer: '“Dat zegt wat vaak speelt, niet wat hém tegenhoudt. Vraag het.”',
      why: 'Dat onderzoek was een kleine reeks interviews: het zegt wat daar vaak werd genoemd, niet wat deze lasser tegenhoudt. Hij kan ook moedeloos zijn, iemand willen sparen of het eerst zelf willen rechtzetten.'
    },
    {
      id: 'b27',
      topic: 'red',
      level: 1,
      source: {
        lesson: 'perf.behaviour.hidden',
        quote: 'Bij moedeloosheid helpt alleen dat er iets gebeurt en dat je dat terugkoppelt.'
      },
      kind: 'best',
      q: 'Een kaasmaker zegt: “Dat de planning te laat komt, meld ik al maanden. Ik hoor nooit iets terug. Ik begin er niet meer over.” Wat is de beste volgende stap?',
      options: [
        'Nagaan wat er met zijn meldingen gebeurde en hem dat laten horen',
        'Hem verzekeren dat niemand hem het melden kwalijk neemt',
        'Hem vragen het nog één keer te melden, nu op het formulier',
        'Hem vragen bij wie hij het de laatste keer heeft gemeld'
      ],
      answer: 'Nagaan wat er met zijn meldingen gebeurde en hem dat laten horen',
      close: 'Hem vragen bij wie hij het de laatste keer heeft gemeld',
      why: 'Hij is moedeloos: alleen merken dat er iets gebeurt en daarover horen, helpt. Geruststellen past bij angst, en nog eens melden zonder antwoord verandert niets. Vragen bij wie hij het meldde helpt je zoeken, maar verandert zelf nog niets.'
    },
    {
      id: 'b28',
      topic: 'red',
      level: 1,
      source: {
        lesson: 'perf.behaviour.hidden',
        quote: 'Vraag iemand onder vier ogen wat het lastig maakt, en kijk samen wat de teamleider moet weten.'
      },
      kind: 'all',
      q: 'Tekenaar Ruud houdt een late tekening nog even voor zich om hem eerst af te maken. Wat kun jij als consultant zelf doen? Kies alle juiste antwoorden.',
      options: [
        'Hem onder vier ogen vragen wat het lastig maakt',
        'Zelf de teamleider vertellen dat de tekening later komt',
        'Samen bekijken wat de teamleider moet weten',
        'Met hem doorwerken en het pas melden als ze af is',
        'Meegaan als hij het aan de teamleider vertelt'
      ],
      answers: [
        'Hem onder vier ogen vragen wat het lastig maakt',
        'Samen bekijken wat de teamleider moet weten',
        'Meegaan als hij het aan de teamleider vertelt'
      ],
      why: 'Jij kunt vragen, meedenken en meegaan. Zelf melden neemt zijn besluit over, en wachten tot de tekening af is kost tijd waarin de teamleider nog iets had kunnen doen.'
    },
    {
      id: 'b29',
      topic: 'red',
      level: 2,
      source: {
        lesson: 'perf.behaviour.askred',
        quote: '“Wat zou dit kunnen tegenhouden?” Wacht daarna. Stilte hoort erbij.'
      },
      q: 'Je vraagt een liftmonteur: “Wat zou de keuring van vrijdag kunnen tegenhouden?” Hij kijkt voor zich uit en zegt niets. Wat doe je?',
      options: [
        'Zeggen: “Mooi, dan staat het klaar voor vrijdag.”',
        'Niets zeggen en op zijn antwoord wachten',
        'Vragen: “Maar verder loopt het toch wel goed?”',
        'Zelf raden: “Komt dat door de planning van het werk?”'
      ],
      answer: 'Niets zeggen en op zijn antwoord wachten',
      why: 'Stilte hoort bij een open vraag. Vul je die op met een conclusie, een ja-vraag of je eigen gok, dan hoor je zijn antwoord niet.'
    },
    {
      id: 'b30',
      topic: 'red',
      level: 2,
      source: {
        lesson: 'perf.behaviour.askred',
        quote: 'Vroeg iemand naar iets zeldzaams, dan vond men de vrager minder prettig.'
      },
      q: 'Je helpt een vleesverwerker met de temperatuurlijsten. Een collega wil het gesprek openen met: “Vul je de temperatuurlijst weleens achteraf in?” Hij zegt: “Dan ga je uit van een probleem, dat werkt toch?” Wat raad je aan?',
      options: [
        'Houd de vraag, want hoe scherper, hoe eerlijker het antwoord',
        'Vraag liever of de lijst naar zijn idee goed wordt ingevuld',
        'Vraag naar gewone zorgen, zoals wat bij die lijst stroef loopt',
        'Stel die vraag aan de hele ploeg tegelijk, dan is ze minder persoonlijk'
      ],
      answer: 'Vraag naar gewone zorgen, zoals wat bij die lijst stroef loopt',
      why: 'Uitgaan van een probleem helpt, maar deze vraag gaat over wat iemand zelf fout doet en klinkt als een beschuldiging. Vraag daarom naar gewone zorgen.'
    },
    {
      id: 'b31',
      topic: 'red',
      level: 2,
      source: {
        lesson: 'perf.behaviour.askred',
        quote: 'wat er nu gebeurt, wie het van jou hoort en wanneer hij iets terughoort. En dan doe je dat.'
      },
      q: 'Je beloofde een heftruckchauffeur om elf uur te laten horen hoe het met zijn beschadigde lading staat. Het is bijna elf en er is nog niets besloten. Wat doe je?',
      options: [
        'Wachten tot er een besluit is, zodat hij meteen het hele verhaal hoort',
        'Zelf de knoop doorhakken, zodat je om elf uur iets hebt',
        'Hem vragen om zelf even bij de teamleider te gaan horen',
        'Om elf uur naar hem toe gaan en zeggen dat er nog niets is'
      ],
      answer: 'Om elf uur naar hem toe gaan en zeggen dat er nog niets is',
      why: 'Je zei wanneer hij iets zou horen, dus je komt dan terug, ook zonder nieuws. Besluiten is niet aan jou, en de vraag terugleggen breekt je afspraak.'
    },
    {
      id: 'b32',
      topic: 'red',
      level: 3,
      source: {
        lesson: 'perf.behaviour.confidence',
        quote: 'Overkomt het jou? Ga naar je projectleider of de vertrouwenspersoon van je eigen bedrijf.'
      },
      q: 'Een afdelingshoofd bij de klant maakt steeds opmerkingen over jouw uiterlijk. Je wilt er iets mee. Waar ga je heen?',
      options: [
        'Naar de leidinggevende op de vloer, want die moet dit van je horen',
        'Naar de directeur van de klant, want die is zijn baas',
        'Naar een collega bij de klant, en vragen het stil te houden',
        'Naar je projectleider of de vertrouwenspersoon van je bedrijf'
      ],
      answer: 'Naar je projectleider of de vertrouwenspersoon van je bedrijf',
      why: 'Overkomt ongewenst gedrag jou, dan heb je een eigen ingang: je projectleider of de vertrouwenspersoon van je eigen bedrijf. Je hoeft het niet alleen te dragen.'
    },
    {
      id: 'b33',
      topic: 'red',
      level: 3,
      source: {
        lesson: 'perf.behaviour.confidence',
        quote: 'Bij een noodgeval waarschuw je de bhv, de hulpverleners van het bedrijf.'
      },
      q: 'Uit een vat lekt zuur over de vloer. Operator Milan zegt: “Ik gooi er een doek op, je hoeft niemand iets te zeggen.” Wat doe je?',
      options: [
        'Hem helpen het lek te dichten en het daarna samen melden',
        'Hem en anderen weghouden en bhv en chef waarschuwen',
        'Eerst je projectleider bellen en wachten op wat hij zegt',
        'Hem eerst vragen of zijn naam in de melding mag'
      ],
      answer: 'Hem en anderen weghouden en bhv en chef waarschuwen',
      why: 'Dit is een noodgeval: iemand kan gewond raken. Jij en Milan blijven allebei uit de buurt, met of zonder doek. Zeg hem dat je waarschuwt. Zelf dichtmaken is gevaarlijk, en wachten of eerst over zijn naam praten kost tijd.'
    },
    {
      id: 'b34',
      topic: 'red',
      level: 3,
      source: {
        lesson: 'perf.behaviour.confidence',
        quote: 'Vraag bij de start van een opdracht vier dingen'
      },
      kind: 'all',
      q: 'Maandag begin je bij een nieuwe klant. Welke vragen stel je vooraf, zodat je weet bij wie je terechtkunt met wat je hoort? Kies alle juiste antwoorden.',
      options: [
        'Aan wie meld ik het als ik gevaar zie?',
        'Welk cijfer staat hier het vaakst op rood?',
        'Waar gaat een vermoeden van fraude heen?',
        'Wie is de vertrouwenspersoon bij deze klant?',
        'Wie bij de klant gaat over mijn planning?',
        'Wie is de vertrouwenspersoon van mijn eigen bedrijf?'
      ],
      answers: [
        'Aan wie meld ik het als ik gevaar zie?',
        'Waar gaat een vermoeden van fraude heen?',
        'Wie is de vertrouwenspersoon bij deze klant?',
        'Wie is de vertrouwenspersoon van mijn eigen bedrijf?'
      ],
      why: 'Het gaat om de routes voor gevaar, fraude en ongewenst gedrag, bij de klant en bij je eigen bedrijf. Vragen over rode cijfers of je planning zijn prima, maar wijzen geen weg voor nieuws dat je hoort.'
    },
    {
      id: 'b35',
      topic: 'red',
      level: 4,
      source: {
        lesson: 'perf.behaviour.blame',
        quote: 'begin met één team en een leidinggevende die vooraf zegt wat er bij rood gebeurt'
      },
      q: 'In een bedrijf waar rode cijfers worden afgestraft, wil een teamleider toch met één ploeg een dagbord beginnen. Naast elke gemiste dag komen de reden en wie helpt, en na zes weken kijken ze terug. Wat mist er vooral?',
      options: [
        'Dat een gemiste dag tot op de oorzaak wordt uitgezocht',
        'Dat hij belooft niemand in de groep op rood aan te spreken',
        'Dat de andere ploegen het bord zien en ervan kunnen leren',
        'Dat er een grens komt voor het aantal rode dagen per week'
      ],
      answer: 'Dat hij belooft niemand in de groep op rood aan te spreken',
      why: 'Zonder die uitspraak weet de ploeg niet of melden veilig is. Eén gemiste dag start geen zoektocht, andere ploegen laten meekijken maakt er een schandpaal van, en een grens voor rood leert vooral groen te schrijven.'
    },
    {
      id: 'b36',
      topic: 'red',
      level: 4,
      source: {
        lesson: 'perf.behaviour.blame',
        quote: 'zonder grafiek met grenzen, of met minder dan ongeveer tien punten erin, is het te vroeg om dat te zeggen'
      },
      q: 'Het weekcijfer van een verpakkingsploeg is rood. Meestal is het goed genoeg. Er zijn pas zeven weken gemeten en er is niet afgesproken bij welke stand iemand iets moet doen. De baas wil van elke ploegchef een oorzaak. Wat raad je aan?',
      options: [
        'Laat de ploegchefs de oorzaak zoeken, dan leren ze van het rood',
        'Start een verbeterproject, want rood vraagt om een vaste oplossing',
        'Noteer de week en zoek nog geen oorzaak; er is te weinig gemeten',
        'Zet de week op groen met een toelichting, dan blijft de rust bewaard'
      ],
      answer: 'Noteer de week en zoek nog geen oorzaak; er is te weinig gemeten',
      why: 'Met zeven weken kun je niet zeggen of dit meer is dan gewone schommeling, en het niveau is goed genoeg. Een oorzaak eisen maakt er een verhoor van; rood groen kleuren verbergt het.'
    },
  ],
};

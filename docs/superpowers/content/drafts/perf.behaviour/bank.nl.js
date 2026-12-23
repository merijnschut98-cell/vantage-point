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
      q: 'Een hotel telt sinds kort het aantal schoongemaakte kamers per dienst. Kamermeisje Fatou meldt geen kapotte lampen meer. Haar chef vindt dat ze de telling bespeelt. Wat zeg jij?',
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
      q: 'De chef van een wasserij vraagt: “Is bewezen dat een cijfer zonder geld eraan ook gedrag verandert?” Wat antwoord je eerlijk?',
      options: [
        '“Aannemelijk wel. Het sterkste onderzoek gaat over werk met geld eraan.”',
        '“Ja, dat is in veel onderzoek net zo stevig aangetoond als het effect van geld.”',
        '“Nee, zonder geld verandert er weinig aan wat mensen doen.”',
        '“Nee, een cijfer werkt pas als er een gevolg of straf aan hangt.”'
      ],
      answer: '“Aannemelijk wel. Het sterkste onderzoek gaat over werk met geld eraan.”',
      why: 'Het kan gebeuren, maar het hoeft niet. Het sterkste onderzoek gaat over werk waarbij geld aan een resultaat hangt; zonder geld is het bewijs zwakker.'
    },
    {
      id: 'b3',
      topic: 'target',
      level: 1,
      source: {
        lesson: 'perf.behaviour.attention',
        quote: 'Kun je dat missen, prima. Kun je het niet missen, spreek dan af hoe je het in de gaten houdt.'
      },
      q: 'Een drukkerij gaat drukorders per dag tellen. Wat daardoor kan blijven liggen, is het ordenen van oude proefdrukken. De chef zegt: “Dat mag best een maand wachten.” Wat adviseer je?',
      options: [
        'Eerst een tweede cijfer invoeren voor de proefdrukken',
        'Het tellen uitstellen tot de proefdrukken geordend zijn',
        'De drukkers vragen de proefdrukken tussendoor bij te houden',
        'Gewoon starten: als je dit kunt missen, is dat prima'
      ],
      answer: 'Gewoon starten: als je dit kunt missen, is dat prima',
      why: 'Je vraagt vooraf wat minder tijd krijgt, en hier kan dat gemist worden. Dan hoef je er niets tegenover te zetten.'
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
        'De chef vragen of de stijging groot genoeg voor hem is',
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
      q: 'Een woningcorporatie wil 90% van de reparaties binnen tien dagen klaar. Na een maand is dat 93%, maar huurders klagen meer. Monteurs doen de snelle klussen eerst om de termijn te halen. Welk extra cijfer laat zien wat blijft liggen?',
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
        'Het gemiddelde cijfer voor de opnameduur daalde een halve dag',
        'Meer patiënten komen binnen een week weer terug op de afdeling'
      ],
      answer: 'Meer patiënten komen binnen een week weer terug op de afdeling',
      why: 'Een verkeerde prikkel lokt het tegenovergestelde uit van wat je wilde. Patiënten die snel terugkomen, wijzen op slechtere zorg. Meer vroege ontslagen laat zien dat de beloning werkt, en korter liggen kan goed of slecht zijn.'
    },
    {
      id: 'b7',
      topic: 'target',
      level: 2,
      source: {
        lesson: 'perf.behaviour.gaming',
        quote: 'Let ook op een ophoping net boven de grens, de lijn tussen rood en groen.'
      },
      chart: 'perf.behaviour.test.chats',
      q: 'Een helpdesk moet per dag 80% van de chats op tijd beantwoorden. De grafiek telt de dagen per score van een half jaar. Wat zeg je tegen de teamleider?',
      options: [
        '“Dit is een waarschuwingsteken. Vraag hoe de ploeg de 80 haalt.”',
        '“Dit bewijst dat iemand de tijden aanpast. Meld het de eigenaar.”',
        '“De meeste dagen halen de 80, dus de ploeg zit gewoon goed.”',
        '“Zet de grens op 82, dan is die hoge staaf vanzelf verdwenen.”'
      ],
      answer: '“Dit is een waarschuwingsteken. Vraag hoe de ploeg de 80 haalt.”',
      why: 'Net onder de grens staat bijna niets en op de grens heel veel: dat wijst op sturen op de lijn. Het is nog geen bewijs, dus vraag je zonder verwijt hoe de score tot stand komt.'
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
        '“Goed idee, dan letten voormannen scherper op hun eigen werk.”',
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
        'Het aantal bugs loopt voor, dus de klachten dalen volgend kwartaal',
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
        'Op een onafhankelijke toets over het hele vak scoren ze hoger',
        'Het examen viel dit jaar in heel het land iets makkelijker uit',
        'Op een onafhankelijke toets over het hele vak scoren leerlingen lager'
      ],
      answer: 'Op een onafhankelijke toets over het hele vak scoren leerlingen lager',
      close: 'Docenten zeggen dat ze minder tijd geven aan de stof buiten het examen',
      why: 'Campbell voorspelt dat ook het werk zelf vervormt. Lagere scores op het hele vak tonen dat leerlingen minder leerden, terwijl het cijfer steeg. Wat docenten zeggen wijst dezelfde kant op, maar laat nog niet zien wat het met leerlingen doet.'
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
        '“Misschien wordt er minder gemeld. Vraag wat melden nu kost.”',
        '“Waarschijnlijk zijn de bussen beter: er zijn minder gebreken.”',
        '“Misschien repareert de garage slechter. Begin bij de monteurs.”',
        '“Misschien helpt een bonus voor chauffeurs die blijven melden.”'
      ],
      answer: '“Misschien wordt er minder gemeld. Vraag wat melden nu kost.”',
      why: 'Minder meldingen en meer pech samen wijzen eerder op stilte dan op betere bussen. De ranglijst maakt melden duur, dus daar vraag je naar. Een bonus op meldingen maakt er een nieuwe wedstrijd van.'
    },
    {
      id: 'b13',
      topic: 'target',
      level: 4,
      source: { lesson: 'perf.behaviour.redesign', quote: 'Maak die waarneembaar en vooraf bekend' },
      q: 'Een linnenverhuurder gaat per ploeg de gevouwen setjes per uur tellen, als proef. De angst is dat vlekken gemist worden. Welke stopregel kun je het beste gebruiken?',
      options: [
        'Heeft de ploegchef het gevoel dat er vlekken gemist worden, dan stopt hij',
        'Komt meer dan 1 op de 20 setjes terug met vlekken, dan stopt de ploegchef',
        'Is het aantal setjes per uur na zes weken te laag, dan stopt hij',
        'Na zes weken kijken ploeg en chef samen of de proef doorgaat'
      ],
      answer: 'Komt meer dan 1 op de 20 setjes terug met vlekken, dan stopt de ploegchef',
      why: 'Een stopregel noemt iets wat je kunt waarnemen, vooraf bekend, en wie beslist. Een gevoel kun je achteraf betwisten, een te laag cijfer bewaakt de vlekken niet, en de vaste datum is de einddatum.'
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
        'Vraag de kaasmakers hoe het cijfer te omzeilen is',
        'Kies wat je tegenover de ergste uitwegen zet',
        'Zet het plan op één pagina en laat de ploeg tegenspreken',
        'Draai de proef met één ploeg tot de einddatum',
        'Kies samen: houden, aanpassen of stoppen'
      ],
      why: 'De uitwegen bepalen wat je ernaast zet. Dat komt op de pagina, die de ploeg vóór de start kan aanvechten. Pas na de proef valt er iets te kiezen.'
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
      q: 'Een klant las over het autoruitenbedrijf: “Stukloon gaf 44% meer. Dus mijn huidige ploeg gaat straks 44% meer doen.” Wat zeg je?',
      options: [
        '“Reken daar niet op: ongeveer de helft kwam door andere mensen.”',
        '“Dat klopt wel, zolang je werk kiest dat goed te tellen is.”',
        '“Reken op meer, want geld werkt sterker bij een vaste ploeg.”',
        '“Dat cijfer zegt niets, want stukloon verlaagt de kwaliteit.”'
      ],
      answer: '“Reken daar niet op: ongeveer de helft kwam door andere mensen.”',
      why: 'In die studie kwam ongeveer de helft van de stijging doordat bekwamere mensen kwamen en bleven. Met dezelfde ploeg mag je dat deel niet verwachten.'
    },
    {
      id: 'b17',
      topic: 'reward',
      level: 1,
      source: {
        lesson: 'perf.behaviour.fine',
        quote: 'Of de werkgever geld mag innen, is een vraag voor HR, de personeelsafdeling.'
      },
      q: 'Een teamleider wil dat laatkomers bij de dagstart een euro in een pot doen. Hij vraagt jou of dat mag. Wat antwoord je?',
      options: [
        '“Ja, bij zo’n klein bedrag mag je dat zelf beslissen.”',
        '“Nee, een boete werkt averechts, dus begin er niet aan.”',
        '“Als de ploeg de boete goed vindt, hoef je niets na te gaan.”',
        '“Dat weet HR. Vraag het daar voordat je het aankondigt.”'
      ],
      answer: '“Dat weet HR. Vraag het daar voordat je het aankondigt.”',
      why: 'Of een werkgever geld mag innen, is geen vraag voor jou of de teamleider, ook niet bij een klein bedrag of als de ploeg meedoet. HR weet wat mag.'
    },
    {
      id: 'b18',
      topic: 'reward',
      level: 2,
      source: {
        lesson: 'perf.behaviour.bonusread',
        quote: 'Voor een ploeg die er al ruim boven zit niet.'
      },
      q: 'Een installatieploeg krijgt een vast bedrag bij 40 geplaatste meters in een maand, alles of niets. Op de 24e staan ze op 46. Wat doet de regeling nu nog?',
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
      kind: 'best',
      q: 'Een bakkerij betaalt de nachtploeg een bonus als winkels hun brood op tijd hebben. Een vervoerder brengt het rond. Wat is je beste eerste stap?',
      options: [
        'De manager vragen of de ploeg de levertijd wel in de hand heeft',
        'De manager voorstellen het bedrag te verhogen als prikkel',
        'De vervoerder vragen of hij ook aan de bonus wil meedoen',
        'De bakkers vragen wat in een gewone week de levertijd bepaalt'
      ],
      answer: 'De bakkers vragen wat in een gewone week de levertijd bepaalt',
      close: 'De manager vragen of de ploeg de levertijd wel in de hand heeft',
      why: 'Eerst hoor je wat de bakkers zelf kunnen sturen, zoals op tijd klaarzetten. Blijkt het vooral van buiten te komen, dan zeg je dat tegen de manager. Het aan de manager vragen is zinnig, maar de bakkers weten beter wat de tijd bepaalt.'
    },
    {
      id: 'b20',
      topic: 'reward',
      level: 2,
      source: {
        lesson: 'perf.behaviour.bonusread',
        quote: 'Dit volgt uit de regel zelf. Wat mensen echt doen, moet je op de vloer nakijken.'
      },
      q: 'Je voorspelde dat een brouwerij-ploeg vlak onder de grens lastige vaten naar volgende maand schuift. De manager zegt: “Dus dat doen ze al. Ik spreek ze erop aan.” Wat zeg je?',
      options: [
        '“Het is een vermoeden uit de regel. Laten we eerst gaan kijken.”',
        '“Doe dat vooral snel, dan stopt het nog voor de maand om is.”',
        '“Spreek de ploegchef er apart op aan, dat is minder pijnlijk.”',
        '“Wacht tot het kwartaal om is, dan zie je het in de cijfers.”'
      ],
      answer: '“Het is een vermoeden uit de regel. Laten we eerst gaan kijken.”',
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
      q: 'Een inpakploeg klaagde over een haperende etikettenprinter. De manager heeft hem vervangen. Wat raad je hem aan erbij te zeggen?',
      options: [
        '“Zie je hoe goed ik voor deze afdeling zorg?”',
        '“Jullie meldden het, daarom staat er nu een nieuwe.”',
        '“Nu verwachten we ook een hoger cijfer voor dozen per uur.”',
        '“Niets, een nieuwe printer spreekt wel voor zichzelf.”'
      ],
      answer: '“Jullie meldden het, daarom staat er nu een nieuwe.”',
      why: 'Zo zien mensen dat melden iets oplevert. De andere zinnen maken er reclame of een eis van, of laten de ploeg raden waarom de printer kwam.'
    },
    {
      id: 'b22',
      topic: 'reward',
      level: 3,
      source: {
        lesson: 'perf.behaviour.recognise',
        quote: 'Een beloning voorspelt vooral hoeveel iemand doet.'
      },
      q: 'Een kliniek wil schoonmakers per gereinigde kamer betalen, voor minder infecties. Wat voorspelt het patroon uit het onderzoek?',
      options: [
        'Het stuurt op schonere kamers, want geld maakt zorgvuldiger',
        'Het doet niets, want schoonmaken is werk zonder veel plezier',
        'Het stuurt vooral op meer kamers, niet vanzelf op schonere kamers',
        'Het verlaagt de kwaliteit, want geld en plezier bijten elkaar'
      ],
      answer: 'Het stuurt vooral op meer kamers, niet vanzelf op schonere kamers',
      why: 'In het overzicht van studies voorspelt een beloning vooral hoeveel iemand doet. De kliniek wil kwaliteit, en die volgt daar niet uit. Dat geld en plezier elkaar moeten bijten, is niet gezegd.'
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
        '“Het kan ook door het stoppen komen; dat is elders gezien.”',
        '“Klopt, na een bonus gaan mensen doorgaans minder hun best doen.”',
        '“Misschien lag de bonus te laag; een hogere haalt het terug.”',
        '“Dat kan de bonus niet zijn, want die is al een tijdje voorbij.”'
      ],
      answer: '“Het kan ook door het stoppen komen; dat is elders gezien.”',
      why: 'In één fabriek zakte de productie na een geldbeloning van een dag onder het oude niveau. Dat past hier, al bewijst het niets over deze ploeg. “Gemakzuchtig” is een oordeel zonder dat je iets hebt nagevraagd.'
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
        [ 'Je eigen projectleider', 'Aan hem vraag je of dit bij je opdracht hoort' ]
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
        '“Bij een vakman speelt angst niet, dus er zit iets anders achter.”',
        '“Dan hoort zijn chef te beloven dat er niemand boos wordt.”',
        '“Dat zegt wat vaak speelt, niet wat hém tegenhoudt. Vraag het.”'
      ],
      answer: '“Dat zegt wat vaak speelt, niet wat hém tegenhoudt. Vraag het.”',
      why: 'Een kleine studie zegt wat vaak voorkomt, niet wat deze lasser tegenhoudt. Hij kan ook moedeloos zijn, iemand willen sparen of het eerst zelf willen rechtzetten.'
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
      q: 'Een kaasmaker zegt: “Die deur van de koelcel heb ik zo vaak gemeld, ik begin er niet meer over.” Wat is de beste volgende stap?',
      options: [
        'Nagaan wat er met zijn melding gebeurde en hem dat laten horen',
        'Hem vragen wat er gebeurde de vorige keer dat hij het zei',
        'Hem verzekeren dat niemand hem het melden kwalijk neemt',
        'Hem vragen de deur nog een keer op het formulier te zetten'
      ],
      answer: 'Nagaan wat er met zijn melding gebeurde en hem dat laten horen',
      close: 'Hem vragen wat er gebeurde de vorige keer dat hij het zei',
      why: 'Hij is moedeloos: alleen merken dat er iets gebeurt, helpt. Vragen naar de vorige keer is een goede start, maar verandert zelf nog niets. Geruststellen past bij angst.'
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
        'Zelf beslissen dat de klant nu gebeld moet worden',
        'Samen bekijken wat de teamleider moet weten',
        'Buiten de teamleider om de planning aanpassen',
        'Meegaan als hij het aan de teamleider vertelt'
      ],
      answers: [
        'Hem onder vier ogen vragen wat het lastig maakt',
        'Samen bekijken wat de teamleider moet weten',
        'Meegaan als hij het aan de teamleider vertelt'
      ],
      why: 'Jij kunt vragen, meedenken en meegaan. Over de klant en de planning beslis jij niet; dan neem je zijn werk en dat van de teamleider over.'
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
        'Nog even wachten en hem rustig laten nadenken',
        'Vragen: “Maar verder loopt het toch wel goed?”',
        'Zelf raden: “Komt dat door de planning van het werk?”'
      ],
      answer: 'Nog even wachten en hem rustig laten nadenken',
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
      q: 'Een collega wil bij een vleesverwerker beginnen met: “Vul je de temperatuurlijst weleens achteraf in?” Hij zegt: “Ga uit van een probleem, toch?” Wat raad je aan?',
      options: [
        'Houd de vraag, want hoe scherper, hoe eerlijker het antwoord',
        'Vraag liever of de lijst naar zijn idee goed wordt ingevuld',
        'Vraag naar gewone zorgen, zoals wat bij die lijst stroef loopt',
        'Stel die vraag aan de hele ploeg tegelijk, dan is ze minder persoonlijk'
      ],
      answer: 'Vraag naar gewone zorgen, zoals wat bij die lijst stroef loopt',
      why: 'Uitgaan van een probleem helpt, maar een vraag die als beschuldiging klinkt of naar iets zeldzaams vraagt, maakt je minder welkom. Vraag daarom naar gewone zorgen.'
    },
    {
      id: 'b31',
      topic: 'red',
      level: 2,
      source: {
        lesson: 'perf.behaviour.askred',
        quote: 'Daarna zeg je drie dingen: wat er nu gebeurt, wie het van jou hoort en wanneer hij iets terughoort.'
      },
      kind: 'all',
      q: 'Een heftruckchauffeur vertelt je dat een lading voor vanmiddag beschadigd is. Je hebt hem bedankt. Welke zinnen horen er nu bij? Kies alle juiste antwoorden.',
      options: [
        '“Waarom is dit probleem niet eerder gemeld?”',
        '“Ik ga dit nu melden bij de chef van de expeditie.”',
        '“Komt vast goed, maak je er niet druk om.”',
        '“Om twee uur hoor je van mij hoe het ervoor staat.”',
        '“Ik beslis zelf wel of de lading nog meegaat.”'
      ],
      answers: [
        '“Ik ga dit nu melden bij de chef van de expeditie.”',
        '“Om twee uur hoor je van mij hoe het ervoor staat.”'
      ],
      why: 'Hij hoort wat er gebeurt, wie het te horen krijgt en wanneer jij terugkomt. Een verwijt of een geruststelling zegt dat niet, en over de lading beslis jij niet.'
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
        'Naar niemand: als gast bij een klant los je het zelf op',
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
        'Bhv en chef waarschuwen, mensen weghouden, en hem dat zeggen',
        'Eerst je projectleider bellen en wachten op wat hij zegt',
        'Hem eerst vragen of zijn naam bij de melding erbij mag'
      ],
      answer: 'Bhv en chef waarschuwen, mensen weghouden, en hem dat zeggen',
      why: 'Dit is een noodgeval: iemand kan gewond raken. Waarschuwen en afstand houden gaan voor, en je zegt Milan dat je het doet. Zelf repareren, wachten of eerst over zijn naam praten kost tijd.'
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
      q: 'Maandag begin je bij een nieuwe klant. Welke vragen stel je vooraf, zodat je weet waar je met gehoord nieuws heen kunt? Kies alle juiste antwoorden.',
      options: [
        'Aan wie meld ik het als ik gevaar zie?',
        'Wie meldt zich hier het vaakst ziek?',
        'Waar gaat een vermoeden van fraude heen?',
        'Wie is de vertrouwenspersoon bij deze klant?',
        'Wie in het team klaagt het meest over zijn baas?',
        'Wie is de vertrouwenspersoon van mijn eigen bedrijf?'
      ],
      answers: [
        'Aan wie meld ik het als ik gevaar zie?',
        'Waar gaat een vermoeden van fraude heen?',
        'Wie is de vertrouwenspersoon bij deze klant?',
        'Wie is de vertrouwenspersoon van mijn eigen bedrijf?'
      ],
      why: 'Het gaat om de routes voor gevaar, fraude en ongewenst gedrag, bij de klant en bij jezelf. Wie ziek is of klaagt, is nieuws over personen dat je niet verzamelt.'
    },
    {
      id: 'b35',
      topic: 'red',
      level: 4,
      source: {
        lesson: 'perf.behaviour.blame',
        quote: 'Mag het, vraag dan je eigen projectleider het met de opdrachtgever te bespreken, zonder naam.'
      },
      q: 'Teamleider Sara krijgt een uitbrander bij elk rood cijfer. Je mag van haar doorgeven hoe haar baas reageert, zonder naam. Ze is de enige teamleider daar. Wat zeg je haar vooraf?',
      options: [
        '“Ook zonder naam kan hij raden dat het van jou komt.”',
        '“Zonder naam komt hij er niet achter dat jij het was.”',
        '“Ik spreek hem er zelf op aan, dan sta jij erbuiten.”',
        '“Beloof je ploeg alvast dat rood geen gevolgen meer heeft.”'
      ],
      answer: '“Ook zonder naam kan hij raden dat het van jou komt.”',
      why: 'Ze moet kunnen kiezen met de juiste verwachting. Jij spreekt de baas niet zelf aan, dat loopt via je projectleider, en een belofte die haar baas kan breken, doet ze beter niet.'
    },
    {
      id: 'b36',
      topic: 'red',
      level: 4,
      source: {
        lesson: 'perf.behaviour.blame',
        quote: 'zonder grafiek met grenzen, of met minder dan ongeveer tien punten erin, is het te vroeg om dat te zeggen'
      },
      q: 'Een weekcijfer van een verpakkingsploeg is rood. Meestal is het goed genoeg, er is geen actiegrens en je hebt zeven weken aan punten. De baas wil een oorzaak per ploegchef. Wat raad je aan?',
      options: [
        'Laat de ploegchefs de oorzaak zoeken, dan leren ze van het rood',
        'Start een verbeterproject, want rood vraagt om een structurele aanpak',
        'Noteer dat het te vroeg is voor een signaal en regel de grafiek',
        'Zet de week op groen met een toelichting, dan blijft de rust bewaard'
      ],
      answer: 'Noteer dat het te vroeg is voor een signaal en regel de grafiek',
      why: 'Met zeven punten kun je niet zeggen of dit meer is dan schommeling, en het niveau is goed genoeg. Een oorzaak eisen maakt er een verhoor van; rood groen kleuren verbergt het.'
    },
  ],
};

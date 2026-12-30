// perf.dashboards (Nederlands, concept): onderwerp B3 Eén beeldtaal, vier niveaus: plan en werkelijk altijd hetzelfde, afwijkingen laten zien, welke standaard past hier, de rapporten van één afdeling omzetten.
// Alle bedrijven, personen en getallen zijn verzonnen. Studies staan met hun grenzen in de les.
export default {
  lessons: [
    {
      id: 'perf.dashboards.samelook',
      gist: 'Geef werkelijk, plan, vorig jaar en verwachting elk één vaste vorm, op elke pagina dezelfde.',
      title: 'Plan en werkelijk, altijd hetzelfde',
      pre: [
        {
          q: 'Op pagina 1 van een rapport is het plan de donkere staaf, op pagina 2 is dat juist het werkelijke cijfer. Wat is het grootste risico?',
          options: [
            'Het rapport oogt rommelig en dus minder verzorgd',
            'De maker heeft later meer werk om de kleuren te wijzigen',
            'De lezer moet op pagina 2 wat langer naar de kleur kijken',
            'Een lezer houdt het plan voor wat er echt gebeurde',
          ],
          answer: 'Een lezer houdt het plan voor wat er echt gebeurde',
          why: 'Wie op pagina 1 heeft geleerd wat donker betekent, neemt dat mee naar pagina 2. Dan leest hij een wens als een uitkomst.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Vier soorten cijfers',
          teach: [
            'In rapporten komen vooral vier soorten cijfers voor.\n• Werkelijk: wat er echt is gebeurd.\n• Plan: wat je van tevoren wilde halen (soms heet het budget).\n• Vorig jaar: wat er in dezelfde periode een jaar eerder echt gebeurde.\n• Verwachting (vaak “forecast”): wat je nu denkt dat er gaat gebeuren.\n\nWerkelijk en vorig jaar zijn gemeten. Plan en verwachting niet: het plan is vooraf bedacht, de verwachting is een schatting van nu.',
          ],
          why: ['Een lezer weegt een gemeten cijfer anders dan een wens of een schatting. Daarom moet hij in één blik weten welke hij ziet.'],
          simpler: ['Denk aan een wandeling. Wat je gelopen hebt, wat je wilde lopen, wat je vorige keer liep en waar je denkt uit te komen: vier verschillende afstanden.'],
          ask: ['r0', 'r1'],
        },
        {
          id: 'forms',
          title: 'Eén vaste vorm per soort',
          teach: [
            'Spreek af hoe elke soort eruitziet en houd dat op elke pagina vol. Een veelgebruikte keuze: werkelijk is gevuld, vorig jaar vaag gevuld (op wit papier: lichter), plan omlijnd, verwachting gearceerd (schuine streepjes).\n\nZet ook de naam bij de reeks: in een grafiek met twee teams kan omlijnd gewoon het tweede team zijn. In deze grafiek staat links kwartaal drie, dat voorbij is, en rechts kwartaal vier, dat nog komt. Daarom staat werkelijk alleen links en verwachting alleen rechts.',
          ],
          why: ['Met een vaste vorm leert de lezer de legenda één keer. Daarna herkent hij de soort voordat hij de woorden leest.'],
          simpler: ['Denk aan verkeersborden. Een rond bord met rode rand betekent in elke straat een verbod. Je hoeft het niet per straat opnieuw te leren.'],
          pictures: [
            {
              id: 'perf.dashboards.samelook.four',
              alt: 'Staven voor kwartaal drie en vier: vorig jaar vaag, plan omlijnd, werkelijk gevuld in kwartaal drie, verwachting gearceerd in kwartaal vier.',
            },
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'gap',
          title: 'Wat een afwijking is',
          teach: [
            'Een afwijking is het verschil tussen werkelijk en plan. Haalt een magazijn 188 orders terwijl het plan 200 was, dan is er een afwijking van 12 orders, naar beneden.\n\nEen afwijking zie je pas als beide cijfers in dezelfde eenheid over dezelfde periode gaan. Een week naast een maandplan zegt niets. Vergelijk je met vorig jaar in plaats van met het plan, zeg dat er dan bij.',
          ],
          why: ['“Twaalf minder” betekent iets anders tegenover het plan dan tegenover vorig jaar. Zonder die toevoeging vult elke lezer zelf iets in.'],
          simpler: ['Je wilde om acht uur op kantoor zijn en het werd kwart over. De afwijking is een kwartier, gemeten tegen wat je van plan was.'],
          ask: ['r4'],
        },
        {
          id: 'pages',
          title: 'Twee pagina’s naast elkaar',
          teach: [
            'Leg twee pagina’s van een rapport naast elkaar en kijk naar de vorm, nog vóór de cijfers. Staat plan op beide pagina’s hetzelfde? En werkelijk?\n\nVerschilt het, meld dat dan bij de maker van het rapport, met beide pagina’s erbij. Verander niet zelf maar één grafiek: dan klopt het rapport nog steeds niet.',
          ],
          why: ['Een lezer bladert. Wat hij op de ene pagina heeft geleerd, past hij op de volgende toe.'],
          simpler: ['Stel dat op de ene kraan rood warm betekent en op de andere koud. Bij de tweede kraan vertrouw je op wat je net leerde, en je verbrandt je hand.'],
          pictures: [
            {
              id: 'perf.dashboards.samelook.pages',
              alt: 'Twee panelen met werkelijk en plan per maand. Op pagina 1 is werkelijk gevuld en plan omlijnd, op pagina 2 andersom.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een onderdelenfabrikant heeft een maandrapport. Op pagina 1 (leveringen) is werkelijk gevuld en plan omlijnd. Op pagina 2 (reparaties) is het andersom.\n• Stap 1: je zoekt per pagina welke vorm bij werkelijk en plan hoort.\n• Stap 2: je ziet dat ze wisselen.\n• Stap 3: je laat de maker beide pagina’s zien en vraagt op alle pagina’s dezelfde vorm: werkelijk gevuld, plan omlijnd.\nDe cijfers blijven zoals ze zijn.',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Wacht even, welke kleur was het plan ook alweer?”',
      recall: [
        {
          kind: 'match',
          q: 'Koppel elke zin aan het soort cijfer.',
          pairs: [
            ['“In maart hebben we 410 meters geplaatst.”', 'Werkelijk'],
            ['“In januari spraken we voor maart 450 meters af.”', 'Plan'],
            ['“Zoals het nu loopt, komen we in april op 430.”', 'Verwachting'],
            ['“Maart een jaar terug stond op 390.”', 'Vorig jaar'],
          ],
          why: 'Gemeten in maart is werkelijk, vooraf afgesproken is plan, de huidige schatting is verwachting en dezelfde maand eerder is vorig jaar.',
        },
        {
          kind: 'all',
          q: 'Welke van deze cijfers zijn gemeten? Kies alle juiste.',
          options: [
            'Het aantal storingen dat vorige maand is geregistreerd',
            'Het aantal storingen dat als plan voor dit jaar is afgesproken',
            'Het aantal storingen in dezelfde maand een jaar geleden',
            'Het aantal storingen dat als verwachting voor volgende maand geldt',
          ],
          answers: ['Het aantal storingen dat vorige maand is geregistreerd', 'Het aantal storingen in dezelfde maand een jaar geleden'],
          why: 'Vorige maand en een jaar geleden zijn voorbij en geteld. Een jaarplan is een wens en een schatting gaat over wat nog komt.',
        },
        {
          q: 'Het is oktober. Een collega tekent november en december als gevulde staven, “want die cijfers zijn bijna zeker”. Gevuld betekent in jullie rapport werkelijk. Wat klopt?',
          options: [
            'De staven kunnen zo blijven, want bijna zeker is bijna gemeten',
            'Ze horen omlijnd, want deze maanden zijn nog niet voorbij',
            'Ze horen gearceerd, want het is een schatting van nu',
            'De maanden tot oktober horen ook gearceerd, want het jaar loopt nog',
          ],
          answer: 'Ze horen gearceerd, want het is een schatting van nu',
          why: 'Wat je nu denkt dat er komt, is een verwachting, hoe zeker ook. Omlijnd is voor het plan: wat jullie vooraf wilden halen. De maanden tot oktober zijn gemeten en blijven gevuld.',
        },
        {
          q: 'Een maker geeft het plan per pagina een andere vorm, steeds met een legenda erbij. Waarom is dat niet genoeg?',
          options: [
            'De lezer moet op elke pagina opnieuw uitzoeken wat hij ziet',
            'De meeste lezers weten niet wat een legenda is of waar hij staat',
            'De legenda neemt te veel plaats in om de cijfers te tonen',
            'De legenda moet dan ook nog op elke pagina op dezelfde plek staan',
          ],
          answer: 'De lezer moet op elke pagina opnieuw uitzoeken wat hij ziet',
          why: 'Een legenda helpt op die ene pagina, maar wie bladert, leest op gewoonte. Met een vaste vorm hoeft hij niet te zoeken.',
        },
        {
          q: 'Plan voor de week: 60 inspecties. Werkelijk: 52. In het rapport staat ernaast: vorig jaar 48. Welke zin klopt?',
          options: [
            'De afwijking van het plan is 4 inspecties, naar boven',
            'Er is geen afwijking, want het is beter dan vorig jaar',
            'De afwijking van het plan is 12 inspecties, naar beneden',
            'De afwijking van het plan is 8 inspecties, naar beneden',
          ],
          answer: 'De afwijking van het plan is 8 inspecties, naar beneden',
          why: 'Afwijking van het plan is werkelijk min plan: 52 en 60 verschillen 8. Vorig jaar is een andere vergelijking en die zeg je apart.',
        },
        {
          q: 'In jullie rapporten is werkelijk een gevulde staaf, plan een omlijnde en de verwachting een gearceerde. Pagina 1 toont werkelijk gevuld en plan omlijnd, pagina 2 werkelijk gevuld en verwachting gearceerd, pagina 3 plan omlijnd en verwachting gevuld. Welke pagina moet de maker aanpassen?',
          options: [
            'Pagina 1, want daar ontbreekt de verwachting',
            'Pagina 2, want daar ontbreekt het plan',
            'Pagina 1 en 2, want die tonen niet dezelfde soorten',
            'Pagina 3, want daar lijkt de verwachting gemeten',
          ],
          answer: 'Pagina 3, want daar lijkt de verwachting gemeten',
          why: 'Op pagina 3 heeft de verwachting de vorm van werkelijk, dus een lezer houdt een schatting voor een uitkomst. Een pagina hoeft niet alle soorten te tonen.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Een collega wil het plan in het hele rapport als gevulde staaf tekenen, werkelijk omlijnd. Elke pagina gelijk. Wat is het beste antwoord?',
          options: [
            '“Prima, zolang het overal gelijk is, gaat niemand het verkeerd lezen.”',
            '“Draai het liever om: gevuld voor werkelijk is een veelgebruikte afspraak.”',
            '“Doe het per pagina anders, dan valt het plan goed op.”',
            '“Laat de vorm weg en zet bij de staven getallen.”',
          ],
          answer: '“Draai het liever om: gevuld voor werkelijk is een veelgebruikte afspraak.”',
          close: '“Prima, zolang het overal gelijk is, gaat niemand het verkeerd lezen.”',
          why: 'Gelijk houden is het belangrijkste. Maar lezers zien ook andere rapporten, en daar is gevuld vaak werkelijk. Met de gangbare keuze voorkom je dat zij zich vergissen.',
        },
        {
          chart: 'perf.dashboards.samelook.quiz',
          q: 'Je rapport gebruikt gevuld voor werkelijk en omlijnd voor plan. Wat is er mis met deze pagina?',
          options: [
            'De vormen van werkelijk en plan zijn hier omgedraaid',
            'Het plan is in beide maanden op hetzelfde aantal gezet',
            'Er staat geen verwachting voor de maand juli bij',
            'Werkelijk komt in juni boven het plan uit, en dat kan niet',
          ],
          answer: 'De vormen van werkelijk en plan zijn hier omgedraaid',
          why: 'Werkelijk is hier omlijnd en plan gevuld. Wie de vaste afspraak kent, houdt 30 voor gemeten terwijl dat het plan is.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een onderdelenfabrikant zegt de controller: “Elke afdeling mag zijn eigen kleuren kiezen voor plan en werkelijk. Dat houdt het leuk.” Je zit erbij namens je projectteam.',
        ask: 'Wat zeg je?',
        model: 'Ik snap dat afdelingen hun eigen stijl willen. Maar wie twee rapporten leest, moet dan telkens eerst uitzoeken wat plan is en wat werkelijk. Een vergissing daarin is snel gemaakt. Zullen we voor de soorten cijfers één vorm afspreken, en de afdelingen vrij laten in de rest? Ik bespreek het met mijn projectleider.',
        rubric: ['Erkent de wens van de afdelingen', 'Legt het risico van verwarring uit', 'Stelt één vorm voor de soorten voor en laat de rest vrij'],
        pushback: {
          lines: ['Onze mensen kennen hun eigen kleuren al. Waarom zou dat veranderen?', 'Een legenda erbij en klaar, toch?'],
          model: 'Binnen de eigen afdeling gaat het vaak goed. Het lastige begint bij wie meerdere rapporten leest, zoals de directie. Een legenda helpt, maar iedereen moet hem dan telkens opzoeken. We kunnen klein beginnen: de twee rapporten die u samen bekijkt, en daarna kiest u.',
          rubric: ['Neemt serieus dat de afdeling haar kleuren kent', 'Wijst op lezers van meerdere rapporten', 'Stelt een kleine stap voor en laat de keuze bij de klant'],
        },
      },
      sayIt: 'Leg in 30 seconden uit waarom plan en werkelijk overal dezelfde vorm moeten hebben.',
      terms: [
        { term: 'Werkelijk', def: 'Wat er echt is gebeurd, gemeten.' },
        { term: 'Plan', def: 'Wat je van tevoren wilde halen; soms budget genoemd.' },
        { term: 'Verwachting', def: 'Wat je nu denkt dat er gaat gebeuren; vaak forecast genoemd.' },
        { term: 'Vorig jaar', def: 'Wat er in dezelfde periode een jaar eerder echt gebeurde.' },
        { term: 'Afwijking', def: 'Het verschil tussen werkelijk en plan.' },
      ],
    },
    {
      id: 'perf.dashboards.variance',
      gist: 'Laat het verschil zelf zien, kleur het naar goed of slecht en zet teken en woord erbij.',
      title: 'Afwijkingen laten zien',
      pre: [
        {
          q: 'In een rapport is elk getal boven het plan groen en elk getal eronder rood. Bij welk cijfer gaat dat mis?',
          options: [
            'Bij de kosten, want boven het plan is daar slecht',
            'Bij de omzet, want boven het plan is daar juist goed',
            'Bij de verkochte stuks, want die kennen veel spreiding',
            'Het gaat niet mis, want boven plan is een goed teken',
          ],
          answer: 'Bij de kosten, want boven het plan is daar slecht',
          why: 'Hogere kosten dan gepland zijn slecht, ook al is het verschil een plus. Kleur hoort bij goed of slecht, niet bij plus of min.',
        },
      ],
      parts: [
        {
          id: 'show',
          title: 'Laat het verschil zien',
          teach: [
            'Staan plan en werkelijk naast elkaar, dan moet de lezer het verschil zelf schatten. Zet daarom de afwijking erbij: werkelijk min plan, in eenheden en in procenten. 6 duizend euro boven een plan van 50 duizend is 12 procent; dat laat je het programma uitrekenen.\n\nIn de grafiek staan per maand plan en werkelijk van de onderhoudskosten.',
            'Een afwijking is niet hetzelfde als spreiding. Afwijking: het gat tussen werkelijk en plan. Spreiding: hoeveel een cijfer uit zichzelf beweegt. Een afwijking kan binnen de spreiding vallen (“Een grafiek met grenzen lezen”).',
          ],
          model: { id: 'perf.dashboards.variance.show', after: 1 },
          why: [
            'Een getal voor het verschil haalt het rekenwerk bij de lezer weg, en hij ziet meteen welke maand het grootst afwijkt.',
            'Wie de twee woorden verwart, zoekt een oorzaak voor iets wat gewoon op en neer gaat.',
          ],
          simpler: [
            'Op een kassabon staat ook je wisselgeld. Je hoeft niet zelf uit te rekenen wat je terugkrijgt, en je ziet meteen of het bedrag kan kloppen.',
            'Je reistijd is elke dag anders: dat is spreiding. Dat je vandaag tien minuten later was dan je wilde: dat is een afwijking.',
          ],
          pictures: [
            {
              id: 'perf.dashboards.variance.months',
              alt: 'Onderhoudskosten per maand, januari tot en met april: plan omlijnd op 50, werkelijk gevuld op 53, 48, 56 en 47.',
            },
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'meaning',
          title: 'Goed of slecht, niet plus/min',
          teach: [
            'Kleur naar betekenis: groen voor een gunstige afwijking, rood voor een slechte. Een plus is bij omzet goed en bij kosten slecht. Spreek per cijfer af welke kant goed is, met de eigenaar ervan.\n\nRood zegt alleen: slechter dan plan. Eén rode week of maand is nog geen reden om een oorzaak te zoeken. Vraag eerst: is een afgesproken actiegrens overschreden, of is er een signaal? Zie “Een prestatiebord dat stuurt”.\n\nDe grafiek toont alleen de verschillen, met opzet zonder groen en rood. Lees het woord.',
          ],
          why: ['Wie rood ziet, denkt “mis”. Staat rood bij een meevaller, dan verliest de kleur haar betekenis.'],
          simpler: ['Tien euro meer op je loon is fijn, tien euro meer op je energierekening niet. Hetzelfde plusteken, een ander oordeel.'],
          pictures: [
            {
              id: 'perf.dashboards.variance.diff',
              alt: 'Twee panelen met het verschil per maand. Kosten: plus is slecht. Omzet: plus is goed. Elke maand heeft het woord erbij.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. De onderhoudsdienst van een netbeheerder had in maart een plan van 50 duizend euro en gaf 56 duizend uit.\n• Stap 1: verschil = werkelijk min plan = 56 min 50 = plus 6 duizend.\n• Stap 2: meer kosten is slecht, dus rood, met het woord “slecht”.\n• Stap 3: het programma toont erbij 12 procent boven plan. Die deling hoef je niet zelf te doen.\n\nIn februari was het verschil min 2: minder uitgegeven dan gepland, dus “goed”. Beide woorden zeggen alleen hoe de maand tegenover het plan staat. Een oorzaak zoek je nog niet.',
          },
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'scale',
          title: 'Dezelfde schaal',
          teach: [
            'Zet je twee grafieken naast elkaar om te vergelijken, geef ze dan dezelfde schaal: een staaf van dezelfde lengte betekent dan hetzelfde verschil. In de grafiek met kosten en omzet lopen beide van −10 tot +10.\n\nPassen de getallen niet op één schaal, toon dan procenten, of zeg er duidelijk bij dat de schalen verschillen. Meer over assen staat in “Grafieken die misleiden”.',
          ],
          why: ['Een programma kiest vaak per grafiek een eigen schaal. Dan lijkt een klein verschil net zo groot als een groot.'],
          simpler: ['Twee foto’s van kinderen, de ene van dichtbij en de andere van ver: je kunt niet zien wie langer is.'],
          ask: ['r4'],
        },
        {
          id: 'notonly',
          title: 'Niet alleen kleur',
          teach: [
            'Zet naast de kleur ook een teken en een woord. Plus of min zegt de richting, “goed” of “slecht” het oordeel. Alleen een plus is niet genoeg: die is bij kosten slecht en bij omzet goed.\n\nOngeveer 1 op de 12 mannen van Europese afkomst ziet rood en groen slecht uit elkaar. Ook een zwart-witte afdruk of felle zon op een telefoon haalt de kleur weg.\n\nTest het: maak het scherm grijs. Kun je nog zien wat goed is en wat niet?',
          ],
          model: { id: 'perf.dashboards.variance.notonly', after: 0 },
          why: ['Kleur is snel, maar niet iedereen ziet haar. Een woord werkt in elk geval.'],
          simpler: ['Bij sommige bordspellen heeft elke speler een eigen kleur én een eigen vorm pion. Dan kan ook iemand meedoen die de kleuren niet uit elkaar houdt.'],
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Alles wat groen is, is toch goed nieuws?”',
      recall: [
        {
          q: 'Een magazijn had in het plan staan: hooguit 30 klachten. Het werden er 34. Hoe zet je dat in het rapport?',
          options: ['Plus 4, goed', 'Min 4, goed', 'Plus 4, slecht', 'Min 4, slecht'],
          answer: 'Plus 4, slecht',
          why: 'Werkelijk min plan is 34 min 30, dus plus 4. Meer klachten dan gepland is slecht.',
        },
        {
          q: 'Het plan is 50 overuren per week. Deze week waren het er 52. Weken van 44 tot 57 uur zijn hier gewoon. Wat zeg je?',
          options: [
            'Er is geen afwijking, want 52 valt binnen het gewone',
            'Er is een afwijking van 2 uur, binnen de gewone spreiding',
            'De spreiding is 2 uur, want zoveel ligt het boven het plan',
            'Er is een afwijking van 2 uur, dus we zoeken de oorzaak',
          ],
          answer: 'Er is een afwijking van 2 uur, binnen de gewone spreiding',
          why: 'De afwijking is het gat met het plan: 2 uur. De spreiding is hoeveel het cijfer uit zichzelf beweegt, hier van 44 tot 57. Beide zijn waar, en een oorzaak zoeken is hier te vroeg.',
        },
        {
          kind: 'all',
          q: 'In welke gevallen kleur je de afwijking rood? Kies alle juiste.',
          options: [
            'De uitval ligt 3 punten hoger dan gepland',
            'De omzet ligt 5 procent hoger dan gepland',
            'De levering op tijd ligt 4 punten lager dan gepland',
            'De energiekosten liggen 6 procent lager dan gepland',
          ],
          answers: ['De uitval ligt 3 punten hoger dan gepland', 'De levering op tijd ligt 4 punten lager dan gepland'],
          why: 'Meer uitval en minder op tijd geleverd zijn slecht. Hogere omzet en lagere kosten zijn gunstig.',
        },
        {
          q: 'Een magazijn heeft 10 procent minder voorraad dan gepland. De maker van het rapport vraagt jou welke kleur dat krijgt. Wat antwoord je?',
          options: [
            'Groen, want minder voorraad betekent minder geld dat vastligt',
            'Rood, want er ligt minder dan het plan en dat is een tekort',
            'Nog geen kleur, tot de eigenaar zegt welke kant hier goed is',
            'Groen of rood per week, naar hoe druk het toen was',
          ],
          answer: 'Nog geen kleur, tot de eigenaar zegt welke kant hier goed is',
          why: 'Minder voorraad kan goed zijn (minder geld dat vastligt) en slecht (orders die moeten wachten). Welke kant goed is, spreek je één keer af met de eigenaar van het cijfer, en dat blijft zo.',
        },
        {
          kind: 'best',
          q: 'De directeur wil de afwijkingen van twee teams vergelijken, in twee grafieken naast elkaar. Het programma geeft team A een schaal tot 5 en team B tot 50. Beide passen op één schaal. Wat is het beste?',
          options: [
            'Beide grafieken dezelfde schaal geven, ook al worden de staven van A klein',
            'De schalen zo laten en er duidelijk bij zetten dat ze verschillen',
            'Beide grafieken een eigen kleur geven, zodat niemand ze verwart',
            'De grafiek van team B kleiner afdrukken, zodat de staven korter worden',
          ],
          answer: 'Beide grafieken dezelfde schaal geven, ook al worden de staven van A klein',
          close: 'De schalen zo laten en er duidelijk bij zetten dat ze verschillen',
          why: 'Met de eigen schalen lijkt een verschil van 4 bij team A groter dan een van 30 bij team B. Een zin erbij is eerlijk, maar het oog vergelijkt toch de lengtes.',
        },
        {
          q: 'Een rapport toont afwijkingen met alleen rode en groene staven, zonder tekens. Welke verbetering helpt elke lezer?',
          options: [
            'Fellere kleuren kiezen die op een scherm beter opvallen',
            'De staven dikker maken, zodat de kleur groter in beeld komt',
            'Een legenda toevoegen die uitlegt wat rood en groen betekenen',
            'Bij elke staaf de waarde met plus of min en “goed” of “slecht” zetten',
          ],
          answer: 'Bij elke staaf de waarde met plus of min en “goed” of “slecht” zetten',
          why: 'Wie de kleuren niet uit elkaar houdt, heeft niets aan fellere of grotere vlakken of aan een legenda. Een teken en een woord werken ook zonder kleur.',
        },
      ],
      practice: [
        {
          chart: 'perf.dashboards.variance.quiz',
          kind: 'all',
          q: 'Een perserij toont vier aantallen, elk in procenten boven of onder het plan. Meer productie is goed; meer uitval, overuren en klachten zijn slecht. Welke rijen zijn slecht nieuws? Kies alle juiste.',
          options: ['Uitval', 'Productie', 'Overuren', 'Klachten'],
          answers: ['Productie', 'Overuren'],
          why: 'Uitval ligt 4 procent lager dan het plan: goed. Productie ligt 6 procent lager en overuren 8 procent hoger: beide slecht. Minder klachten is goed.',
        },
        {
          q: 'Een rapport toont kosten en omzet met groene en rode staven, met plus of min bij elke staaf. Iemand drukt het af in zwart-wit. Is nu nog te zien wat goed is?',
          options: [
            'Ja, want het teken toont de richting en dus ook het oordeel',
            'Ja, want rood wordt op papier donkerder dan groen',
            'Nee, want het teken toont de richting, niet het oordeel',
            'Nee, want op papier valt een plus of min niet op',
          ],
          answer: 'Nee, want het teken toont de richting, niet het oordeel',
          why: 'Plus 4 is bij kosten slecht en bij omzet goed. Zonder kleur moet er een woord bij staan: goed of slecht. Of rood op papier donkerder wordt, hangt af van de gekozen tinten.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Een afdelingshoofd bij een netbeheerder zegt: “Zet alles boven plan maar groen, dat ziet er positief uit.” Je projectleider vraagt jou te antwoorden.',
        ask: 'Wat zeg je?',
        model: 'Ik begrijp dat u goed nieuws wilt zien. Maar bij kosten en storingen is boven plan juist slecht. Als die groen zijn, denkt een lezer dat het goed gaat. Zullen we per cijfer afspreken welke kant goed is, en daar de kleur op zetten, met plus of min en een woord erbij?',
        rubric: ['Erkent de wens om positief te tonen', 'Noemt een cijfer waar meer juist slecht is', 'Stelt voor per cijfer de goede kant af te spreken'],
        pushback: {
          lines: ['Dan staat mijn scherm straks vol rood. Dat demotiveert.', 'Kunnen we niet gewoon groen houden en in het overleg uitleggen wat slecht is?'],
          model: 'Veel rood is vervelend, maar het zegt iets over het plan of over het werk, en dat wilt u weten. Uitleg in het overleg bereikt niet wie alleen het scherm ziet. We kunnen wel rustig beginnen: alleen de cijfers kleuren waar u iets op beslist, en de rest grijs laten.',
          rubric: ['Neemt de zorg over demotivatie serieus', 'Wijst op lezers zonder uitleg', 'Stelt een beperkte eerste stap voor'],
        },
      },
      sayIt: 'Leg in 45 seconden uit wat een kleur in een afwijking betekent en hoe je die ook zonder kleur laat zien.',
      terms: [
        { term: 'Spreiding', def: 'Hoeveel een cijfer uit zichzelf op en neer beweegt; dat gewone op en neer heet ook ruis.' },
        { term: 'Gunstige afwijking', def: 'Een verschil met het plan dat goed is, zoals lagere kosten of hogere omzet.' },
        { term: 'Dezelfde schaal', def: 'Dezelfde lengte betekent in beide grafieken hetzelfde verschil.' },
      ],
    },
    {
      id: 'perf.dashboards.standard',
      gist: 'Kies bewust: een gepubliceerde standaard, een huisregel op één pagina of de standaardinstelling. Beloof niet meer dan bekend is.',
      title: 'Welke standaard past hier?',
      pre: [
        {
          q: 'Een bedrijf met zes afdelingen wil één manier van rapporteren. Een manager zegt: “Neem een internationale standaard, dan lezen we meteen sneller.” Wat klopt?',
          options: [
            'Dat is bewezen: met een standaard leest iedereen direct sneller',
            'Dat is niet te zeggen, want een standaard verandert niets aan lezen',
            'Een standaard kan helpen, maar het bewijs voor sneller lezen is dun',
            'Een standaard is bedoeld voor geldcijfers, niet voor andere cijfers',
          ],
          answer: 'Een standaard kan helpen, maar het bewijs voor sneller lezen is dun',
          why: 'Wij kennen twee onderzoeken, elk met duidelijke beperkingen. Vaste betekenis is nuttig, maar een belofte over snelheid gaat verder dan wat is gemeten.',
        },
      ],
      parts: [
        {
          id: 'choices',
          title: 'Drie keuzes',
          teach: [
            'Er zijn grofweg drie keuzes. Een gepubliceerde standaard, zoals IBCS (International Business Communication Standards), een openbare afspraak over hoe zakelijke rapporten eruitzien. Sinds juni 2026 is er ook een ISO-norm, ISO 24896, voor notatie in bedrijfsrapportages, gebaseerd op IBCS. Een huisregel op één pagina: je eigen korte afspraak. Of de instelling van het programma zoals die is: de standaardinstelling.',
            'In de tabel zie je per keuze wat ze levert en kost.\n• Gepubliceerde standaard: al uitgewerkt, kost leertijd.\n• Huisregel op één pagina: kort en eigen, maar het kost onderhoud: iemand moet het bijhouden, en buiten het bedrijf kent niemand het.\n• Instelling van het programma: meteen klaar, maar je krijgt wisselende vormen, omdat een programma vaak kleuren geeft op volgorde van de reeksen.',
          ],
          why: [
            'Drie keuzes met elk een prijs maken het gesprek concreet; “we moeten iets standaardiseren” doet dat niet.',
            'Wie alleen de voordelen noemt, kiest een standaard die daarna blijft liggen.',
          ],
          simpler: [
            'Voor een recept kun je een kookboek volgen, je eigen briefje gebruiken of maar wat doen. Alle drie werken, met een ander risico.',
            'Een kookboek is volledig maar je moet het lezen; je eigen briefje is kort maar je moet het zelf actueel houden.',
          ],
          pictures: [
            {
              id: 'perf.dashboards.standard.choices',
              alt: 'Tabel met drie keuzes, gepubliceerde standaard, huisregel op één pagina en standaardinstelling, met wat elke levert en kost.',
            },
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'gain',
          title: 'Wat een standaard oplevert',
          teach: [
            'Wat je zeker krijgt: elke vorm heeft één betekenis, en een nieuwe collega kan die opzoeken. Over sneller lezen is weinig bekend. In een labonderzoek met 90 studenten maakten zij opdrachten met gewone rapporten en met rapporten volgens IBCS. Met IBCS ging het sneller en met minder fouten. Het is geschreven door een adviesbureau dat zulke rapporten ontwerpt; wij lazen alleen de samenvatting.',
            'Een studie met twaalf medewerkers van één bedrijf vergeleek een dashboard dat volgens IBCS was herbouwd met het oude. Ze waren gemiddeld sneller en over alle taken samen even vaak goed. Eén artikel opzoeken ging trager, en 6 van de 12 hadden het goed, tegen 10 van de 12 op het oude. Bij twaalf mensen kan zo’n verschil ook toeval zijn. Het ging om het hele ontwerp, niet om de vormen alleen.',
          ],
          why: [
            'Wie verkoopt wat hij zelf onderzocht, heeft belang bij de uitkomst. Dat maakt het niet fout, wel een reden om voorzichtig te zijn.',
            'Een gemiddelde verbergt taken die juist slechter gaan, zoals iets opzoeken in een lange lijst.',
          ],
          simpler: [
            'Een fabrikant die zegt dat je met zijn schoenen sneller loopt, geloof je pas echt als iemand zonder belang het ook heeft gemeten.',
            'Een nieuwe indeling van een winkel kan sneller zijn om rond te lopen en toch lastiger om één pak te vinden.',
          ],
          ask: ['r2'],
        },
        {
          id: 'brand',
          title: 'Huisstijl tegen betekenis',
          teach: [
            'Veel bedrijven willen hun merkkleuren in elke grafiek. Dat botst als een merkkleur al betekenis heeft: is het merk rood, dan kan rood niet ook “slecht” zijn.\n\nEen werkbare verdeling: de huisstijl in kop en logo, de cijfers in rustige tinten, en kleur voor goed of slecht. Beslis dit niet zelf; leg het voor aan wie over de huisstijl gaat, samen met je projectleider.',
          ],
          model: { id: 'perf.dashboards.standard.brand', after: 0 },
          why: ['Een lezer moet uit de kleur iets kunnen afleiden. Kleur die vooral het merk toont, vraagt aandacht zonder iets te zeggen.'],
          simpler: ['Als een bedrijf alle borden in zijn eigen merkkleuren zou zetten, ook die van de nooduitgang, dan wist je niet meer welk bord je bij brand moet volgen.'],
          ask: ['r3'],
        },
        {
          id: 'phone',
          title: 'De telefoonversie',
          teach: [
            'Op een telefoon past minder. Houd wat de betekenis draagt: de vaste vorm van elke soort, plus of min met goed of slecht, de namen bij de reeksen en de periode.\n\nWat weg mag: rasterlijnen, versiering, oudere maanden en een tweede grafiek. Gaat er iets weg wat nodig is om te beslissen, dan is dat scherm niet geschikt voor de telefoon.',
          ],
          model: { id: 'perf.dashboards.standard.phone', after: 0 },
          why: ['Wie op de telefoon andere vormen of kleuren gebruikt, moet de lezer twee keer iets laten leren.'],
          simpler: ['Een reisgids in zakformaat laat de grote foto’s weg, maar de plattegrond, de tekens erop en de uitleg van die tekens blijven gewoon hetzelfde.'],
          ask: ['r4'],
        },
        {
          id: 'choose',
          title: 'Kiezen voor deze klant',
          teach: [
            'Kies op drie vragen. Hoeveel mensen en afdelingen lezen de rapporten, ook buiten het bedrijf? Is er iemand die de afspraak bijhoudt? En kan het programma wat je kiest zonder veel handwerk?\n\nJij bereidt de keuze voor, met voor en tegen; de klant beslist, en je projectleider kijkt mee.',
          ],
          why: ['Een standaard die niemand bijhoudt of die het programma niet kan, sneuvelt na een paar maanden.'],
          simpler: ['Voor een gedeelde keuken met twee mensen volstaat een briefje op de deur; voor een bedrijfskantine heb je meer nodig.'],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een netbeheerder met drie afdelingen. De rapporten gaan ook naar de directie en een toezichthouder. Een controller wil ze bijhouden. Het programma kan omlijnde en gearceerde staven na instellen. Er is geen tijd voor een lange cursus. Het oude plan is per afdeling anders gekleurd.',
            ask: 'Welke keuze leg je voor, en met welke prijs?',
            reveal: 'Eén mogelijk voorstel: een huisregel op één pagina die de vormen van IBCS overneemt voor werkelijk, plan, vorig jaar en verwachting, plus goed of slecht met teken en woord. De controller houdt hem bij. De prijs: je volgt IBCS niet volledig, dus noem het niet “volgens de norm”. Wil de toezichthouder de norm zelf, dan verandert het voorstel.',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Er is toch nu een ISO-norm? Dan doen we dat gewoon.”',
      recall: [
        {
          kind: 'all',
          q: 'Een klant wil zijn eigen afspraken over grafieken op één pagina zetten, een huisregel, in plaats van een internationale norm te volgen. Je legt uit wat die eigen pagina kost. Wat noem je? Kies alle juiste.',
          options: [
            'De medewerkers moeten er een cursus voor volgen',
            'Iemand moet hem bijhouden als er iets verandert',
            'Het programma kiest de kleuren op volgorde van de reeksen',
            'Lezers van buiten moeten de vormen nog leren kennen',
          ],
          answers: ['Iemand moet hem bijhouden als er iets verandert', 'Lezers van buiten moeten de vormen nog leren kennen'],
          why: 'Beheer en onbekendheid buiten het bedrijf zijn de prijs van een eigen regel. Een cursus hoort eerder bij een hele standaard, en kleuren op volgorde krijg je als je niets afspreekt.',
        },
        {
          q: 'Een kleine afdeling van acht mensen gebruikt één rapport per week, alleen intern. Plan en werkelijk wisselen er steeds van vorm, en dat gaf al twee keer een misverstand. Niemand wil een handboek. Wat stel je voor?',
          options: [
            'De volledige internationale norm invoeren, met een cursus voor iedereen',
            'De instellingen van het programma laten staan en per rapport kiezen',
            'Het rapport laten zoals het is tot de afdeling groter wordt',
            'Een huisregel op één pagina met een vaste vorm per soort cijfer',
          ],
          answer: 'Een huisregel op één pagina met een vaste vorm per soort cijfer',
          why: 'Bij weinig lezers en weinig rapporten is een korte eigen afspraak genoeg. De norm kost veel tijd, en niets afspreken laat de vormen blijven wisselen.',
        },
        {
          q: 'IBCS is een set vaste afspraken over hoe je grafieken in rapporten tekent. De directeur vraagt: “Lezen onze mensen daarmee sneller?” Welk antwoord is eerlijk?',
          options: [
            '“Ja, in een studie met 90 studenten is dat duidelijk bewezen.”',
            '“Nee, een studie met twaalf medewerkers laat juist zien dat het trager is.”',
            '“Dat weet ik niet voor uw mensen; er is weinig onderzoek naar gedaan.”',
            '“Ja, want het is inmiddels een ISO-norm en die zijn getest.”',
          ],
          answer: '“Dat weet ik niet voor uw mensen; er is weinig onderzoek naar gedaan.”',
          why: 'Het onderzoek met studenten komt van een bureau dat zulke rapporten ontwerpt. In dat met twaalf medewerkers waren de meesten juist sneller, maar niet bij het opzoeken. Een norm is geen bewijs dat lezen sneller gaat.',
        },
        {
          q: 'Een klant kleurt in zijn rapporten alles rood wat slechter is dan het plan. Rood is ook zijn merkkleur. Nu wil hij de staven van alle werkelijke cijfers rood. Wat doe je?',
          options: [
            'De rode staven tekenen, want de huisstijl gaat voor de cijfers',
            'Zelf een andere merkkleur kiezen en die in de rapporten gebruiken',
            'Rood gebruiken en eronder schrijven dat het hier alleen het merk is',
            'Uitleggen dat elk cijfer dan slecht lijkt, en waar het merk wel kan',
          ],
          answer: 'Uitleggen dat elk cijfer dan slecht lijkt, en waar het merk wel kan',
          why: 'Met rode staven lijkt elk cijfer slechter dan het plan, ook een goed cijfer. Een zin eronder lost dat niet op, want de lezer ziet eerst de kleur. De merkkleur kan in kop en logo. Wie over de huisstijl gaat, beslist; jij en je projectleider leggen het voor.',
        },
        {
          q: 'Een ploegleider kijkt elke dag op zijn telefoon of hij moet bijsturen. De grafiek is te vol. Wat laat je als eerste weg?',
          options: [
            'De plus en min bij de afwijkingen, want de kleur zegt genoeg',
            'De namen bij de reeksen, want de vormen zijn bekend',
            'De staven van twee jaar geleden, want daar stuurt hij niet op',
            'De periode, want iedereen weet om welke maand het gaat',
          ],
          answer: 'De staven van twee jaar geleden, want daar stuurt hij niet op',
          why: 'Zonder die staven kan hij hetzelfde besluit nemen. Tekens, namen en periode heeft een lezer nodig om het cijfer goed te lezen.',
        },
        {
          kind: 'best',
          q: 'Een klant wil vastleggen hoe zijn grafieken eruitzien. Je twijfelt tussen een gepubliceerde standaard en een eigen huisregel van één pagina. De klant heeft weinig tijd en vraagt jou om een voorstel. Wat is de beste eerste stap?',
          options: [
            'Vragen wie de afspraak na jouw vertrek gaat bijhouden',
            'De huisregel alvast schrijven en die daarna aan de klant sturen',
            'De norm kiezen, omdat die al is uitgewerkt en geen beheer nodig heeft',
            'Het programma instellen en de keuze laten vallen',
          ],
          answer: 'Vragen wie de afspraak na jouw vertrek gaat bijhouden',
          close: 'De huisregel alvast schrijven en die daarna aan de klant sturen',
          why: 'Zonder beheerder verwatert elke keuze. Een huisregel schrijven kan later, maar eerst moet je weten of iemand hem draagt.',
        },
      ],
      practice: [
        {
          q: 'ISO 24896 is een internationale norm voor grafieken in rapporten. Jullie rapporten volgen een paar vormen daaruit, vastgelegd in jullie eigen huisregel. Een collega zegt tegen de klant: “Wij werken volgens ISO 24896.” Wat is het probleem?',
          options: [
            'De klant kent die norm niet, dus het noemen zegt hem niets',
            'Jullie beloven meer dan wat de huisregel werkelijk doet',
            'Het noemen van een norm is een zaak van de directie',
            'De huisregel is beter en de norm hoeft niet genoemd te worden',
          ],
          answer: 'Jullie beloven meer dan wat de huisregel werkelijk doet',
          why: 'Een paar vormen overnemen is niet hetzelfde als de norm volgen. Zeg wat je wel doet: je eigen regel, gebaseerd op enkele van die vormen.',
        },
        {
          kind: 'match',
          q: 'Drie klanten willen vastleggen hoe hun grafieken eruitzien, bijvoorbeeld hoe je plan en werkelijk tekent. Koppel elke klant aan de aanpak die het best bij hem past.',
          pairs: [
            ['Rapporten voor banken in vijf landen, met een team dat ze bijhoudt', 'Een gepubliceerde standaard'],
            ['Drie afdelingen, alleen intern, met een controller die het bijhoudt', 'Een huisregel op één pagina'],
            ['Eén grafiek voor een proef van een week, daarna gaat hij weg', 'De instelling van het programma'],
          ],
          why: 'Veel lezers buiten het bedrijf en een team ervoor: dan loont een standaard die anderen ook kunnen kennen. Alleen intern: een korte eigen regel. Voor één week is afspraken maken niet de moeite.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Een controller bij een netbeheerder zegt: “Ik wil die ISO-norm. Dan hoeven we niet meer te discussiëren.” Je bent erbij met je projectleider.',
        ask: 'Wat zeg je?',
        model: 'Een norm kan de discussie over vormen beslechten, dat is een voordeel. Dan moet wel iemand hem bijhouden en de rapporten aanpassen, en het programma moet het kunnen. We kennen de inhoud van de ISO-tekst niet in detail. Zullen we eerst vragen wie de rapporten leest en wie ze beheert, en dan met mijn projectleider de keuzes voorleggen?',
        rubric: ['Erkent het voordeel van een norm', 'Noemt de kosten en wat jullie niet weten', 'Stelt vragen vóór de keuze en laat die bij de klant'],
        pushback: {
          lines: ['Iedereen gaat toch naar ISO. Waarom zou je iets zelf verzinnen?', 'Dan lezen we tenminste sneller.'],
          model: 'Een norm kiezen kan heel verstandig zijn, zeker als u met buitenstaanders deelt. Ik zou er alleen geen snelheid bij beloven: ik ken maar twee onderzoeken, en die gingen niet over uw mensen. We kunnen samen op een paar echte vragen kijken hoe uw mensen nu lezen, en daarna met de nieuwe vorm.',
          rubric: ['Geeft de norm een eerlijke plaats', 'Belooft geen snelheid', 'Stelt een eigen meting voor'],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke drie keuzes er zijn en wat elke keuze kost.',
      terms: [
        { term: 'IBCS', def: 'International Business Communication Standards: gepubliceerde regels voor hoe zakelijke rapporten eruitzien.' },
        { term: 'ISO 24896', def: 'ISO-norm uit juni 2026 voor notatie in bedrijfsrapportages, gebaseerd op IBCS.' },
        { term: 'Huisregel', def: 'Een korte eigen afspraak van een bedrijf, liefst op één pagina.' },
        { term: 'Standaardinstelling', def: 'Wat een programma doet als niemand iets aanpast.' },
      ],
    },
    {
      id: 'perf.dashboards.convert',
      gist: 'Zet de rapporten van één afdeling om: begin met een gebruikt rapport met een eigenaar, en beloof alleen wat je kunt waarmaken.',
      title: 'De rapporten van één afdeling omzetten',
      pre: [
        {
          q: 'Een afdeling wil haar twaalf rapporten voortaan met dezelfde vaste vormen voor plan en werkelijk tekenen. Je projectleider vraagt met welk rapport je zou beginnen. Wat stel je voor?',
          options: [
            'Het grootste rapport, want daar valt de meeste winst te halen',
            'Een wekelijks rapport met een eigenaar die het graag wil',
            'De twaalf in één keer, zodat er snel maar één stijl is',
            'Het rapport dat niemand opent, want daar kan niets misgaan',
          ],
          answer: 'Een wekelijks rapport met een eigenaar die het graag wil',
          why: 'Een gebruikt rapport laat snel zien wat werkt, en een eigenaar die het wil, helpt bij de bijsturing. Het grootste of alles tegelijk vergroot de kans op vastlopen.',
        },
      ],
      parts: [
        {
          id: 'first',
          title: 'Welk rapport eerst',
          teach: [
            'Ga je rapporten omzetten, begin dan niet met het grootste. Kies er een dat elke week wordt gebruikt en een eigenaar heeft die de nieuwe stijl wil. Dan merk je snel wat werkt en krijg je antwoorden.\n\nHoud het bij één afdeling. Lukt het daar, dan is er iets om te laten zien. Stem de keuze af met het afdelingshoofd en je projectleider; jij stelt voor.',
          ],
          why: ['Een rapport dat niemand leest, leert je niets. Een rapport zonder eigenaar blijft na de proef liggen.'],
          simpler: ['Verbouw je een huis, dan begin je met de kamer die je elke dag gebruikt en waar iemand mee wil denken, niet met de zolder.'],
          ask: ['r0'],
        },
        {
          id: 'sidebyside',
          title: 'Oud en nieuw naast elkaar',
          teach: [
            'Lever een paar weken lang oud en nieuw naast elkaar, met dezelfde cijfers. In de grafiek staat boven het oude rapport en onder het nieuwe: het oude gaf plan gevuld en werkelijk vaag, het nieuwe werkelijk gevuld en plan omlijnd.\n\nZeg vooraf hoelang deze proefperiode duurt en wie daarna beslist. Zonder einddatum blijven beide bestaan en leest iedereen het oude.',
          ],
          why: ['Lezers kunnen controleren of er niets is weggevallen. Dat scheelt wantrouwen. Het kost wel tijdelijk dubbel werk.'],
          simpler: ['Bij een nieuwe route houd je de eerste keren de oude in je hoofd om te controleren. Na een paar ritten vertrouw je de nieuwe en laat je de oude los.'],
          pictures: [
            {
              id: 'perf.dashboards.convert.oldnew',
              alt: 'Twee panelen met dezelfde cijfers van team Noord en Zuid: oud met werkelijk vaag en plan gevuld, nieuw met werkelijk gevuld en plan omlijnd.',
            },
          ],
          ask: ['r1'],
        },
        {
          id: 'slower',
          title: 'Lezers die het trager vinden',
          teach: [
            'Zegt een ervaren lezer “ik ben nu trager”, neem dat serieus. Uit ervaring, niet uit onderzoek: laat hem het een paar weken proberen en kijk dan samen op echte vragen.\n\nIn het onderzoek met twaalf medewerkers waren er elf gemiddeld sneller op het nieuwe scherm. De twaalfde was trager; die gebruikte het dashboard waarschijnlijk het vaakst. Alle twaalf vonden het nieuwe geschikter, maar het oude scoorde als makkelijker, en één artikel opzoeken ging trager. Houd voor wie losse items opzoekt een tabel.',
          ],
          why: ['“Lastiger” en “trager” zijn niet hetzelfde. Meet het bij de taken die hij echt doet, dan weet je wat je moet aanpassen.'],
          simpler: ['Een nieuw toetsenbord voelt de eerste dagen onhandig. Of je er echt trager mee typt, zie je pas als je het telt.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'exception',
          title: 'Wie een uitzondering toestaat',
          teach: [
            'Er komen uitzonderingen: een rapport voor een klant, een grafiek waarin de vaste vorm niet past. Spreek vooraf af wie ja mag zeggen: meestal de eigenaar van de huisregel, op afdelingsniveau het afdelingshoofd of wie dat aanwijst. Jij beslist niet zelf.\n\nSchrijf op de huisregel wat de uitzondering is, waarom, wie ja zei en wanneer je opnieuw kijkt.',
          ],
          why: ['Zonder afspraak ontstaan stille uitzonderingen. Na een jaar volgt niemand de regel meer en weet niemand waarom.'],
          simpler: ['Wie later thuis mag komen, spreekt dat af met een ouder, met een reden en voor die ene avond. Het wordt geen nieuwe huisregel.'],
          ask: ['r3', 'c2'],
        },
        {
          id: 'promise',
          title: 'Wat je eerlijk kunt beloven',
          teach: [
            'Beloof wat in je eigen hand ligt: in deze rapporten ziet elke soort cijfer er overal hetzelfde uit, en goed en slecht zijn te zien zonder kleur. Beloof geen sneller of beter beslissen: er is weinig onderzoek, en dat vergeleek hele ontwerpen, niet alleen de vormen. Besluiten zijn er niet in gemeten.\n\nWil het afdelingshoofd meer weten, meet dan zelf: een paar vragen, oud en nieuw, met dezelfde lezers. Dat is geen bewijs, wel een aanwijzing.',
          ],
          why: ['Een belofte die niet uitkomt, kost vertrouwen in de hele verandering, ook in wat wel werkt.'],
          simpler: ['Een monteur belooft dat hij de lekkende kraan vervangt en dat ze daarna dicht blijft. Hij belooft niet dat je waterrekening halveert.'],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. De afdeling klantaanvragen van een netbeheerder.\n• Rapport A: een dik maandpakket, bijgehouden door iemand die vertrekt.\n• Rapport B: het weekoverzicht met open aanvragen, elke maandag gebruikt, de teamleider wil het.\n• Rapport C: een lijst waarin medewerkers één aanvraag opzoeken.',
            ask: 'Met welk rapport begin je en wat doe je met de andere twee?',
            reveal: 'Begin met B: wekelijks gebruik en een eigenaar die wil. A wacht tot er een nieuwe eigenaar is. C blijft een tabel: daar zoekt men losse aanvragen op; neem alleen de vaste namen en tekens over. Leg dit voor aan het afdelingshoofd, met je projectleider, en zeg wat je niet belooft.',
          },
          ask: ['r4', 'r5', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Vroeger zag ik het in één keer, nu moet ik zoeken.”',
      recall: [
        {
          q: 'Als proef ga je één weekrapport overzetten op vaste vormen voor plan en werkelijk. Twee rapporten komen in aanmerking. Het eerste heeft de meeste lezers, maar de eigenaar ziet niets in de verandering. Het tweede heeft er minder, en de eigenaar wil graag. Wat stel je voor?',
          options: [
            'Met het eerste beginnen, want daar zien de meeste mensen het verschil',
            'Met het eerste beginnen, want de eigenaar draait wel bij als het er staat',
            'Met het tweede beginnen, want die eigenaar helpt je verbeteren',
            'Met beide tegelijk beginnen, want dan kun je ze vergelijken',
          ],
          answer: 'Met het tweede beginnen, want die eigenaar helpt je verbeteren',
          why: 'Beide worden elke week gebruikt, dus je leert van allebei. Het verschil is de eigenaar: zonder zijn medewerking blijft het rapport na de proef liggen.',
        },
        {
          q: 'Na drie weken oud en nieuw naast elkaar leest iedereen nog het oude. Er was geen einddatum. Wat doe je?',
          options: [
            'Het oude rapport zonder bericht uit de map halen',
            'Het nieuwe rapport terugtrekken, omdat niemand het wil',
            'Beide laten bestaan, want iedereen leest wat hem past',
            'Met de eigenaar een besluitdatum afspreken en die melden',
          ],
          answer: 'Met de eigenaar een besluitdatum afspreken en die melden',
          why: 'Zonder einddatum is er geen reden om te wisselen. Stil weghalen wekt wantrouwen, en direct intrekken weet je niet, want niemand heeft het echt geprobeerd.',
        },
        {
          q: 'Je hebt een weekrapport vernieuwd: de orders staan nu samengevat in staven per week. Een ervaren planner zoekt er elke ochtend één order in op en zegt: “Dit werkt niet.” Wat stel je voor?',
          options: [
            'De orderlijst weer toevoegen, naast de staven',
            'Hem een paar weken laten wennen aan de staven',
            'De staven voor hem in de oude kleuren zetten',
            'Het hele weekrapport terugzetten in de oude vorm',
          ],
          answer: 'De orderlijst weer toevoegen, naast de staven',
          why: 'In staven per week staat zijn order niet, dus wennen helpt hier niet. Voor opzoeken heeft hij een lijst nodig; de rest van het rapport kan nieuw blijven.',
        },
        {
          kind: 'all',
          q: 'In jullie rapporten hebben grafieken vaste, afgesproken vormen. Een teamleider wil voor een klant één grafiek anders tekenen. Wat hoort daarbij? Kies alle juiste.',
          options: [
            'Vragen wie een uitzondering mag toestaan en het daar voorleggen',
            'De uitzondering zelf goedkeuren omdat het maar om één grafiek gaat',
            'Opschrijven wat de uitzondering is, waarom en wie ja zei',
            'Een datum noemen waarop je kijkt of ze nog nodig is',
            'De uitzondering stil doorvoeren zodat er geen discussie komt',
          ],
          answers: ['Vragen wie een uitzondering mag toestaan en het daar voorleggen', 'Opschrijven wat de uitzondering is, waarom en wie ja zei', 'Een datum noemen waarop je kijkt of ze nog nodig is'],
          why: 'Een uitzondering is mogelijk, maar vraagt iemand die mag besluiten, een reden en een datum. Zelf goedkeuren of stil invoeren maakt de regel waardeloos.',
        },
        {
          q: 'Jullie overwegen de rapporten van een afdeling in een nieuwe, vaste stijl te gaan tekenen. Het afdelingshoofd vraagt: “Wat kun je me beloven als we dat doen?” Wat zeg je?',
          options: [
            '“Dat uw mensen in ongeveer de helft van de tijd beslissen.”',
            '“Dat er minder fouten worden gemaakt bij het lezen van de cijfers.”',
            '“Dat plan en werkelijk in deze rapporten overal dezelfde vorm hebben.”',
            '“Dat uw mensen de nieuwe rapporten na een maand prettiger vinden.”',
          ],
          answer: '“Dat plan en werkelijk in deze rapporten overal dezelfde vorm hebben.”',
          why: 'Dat heb je zelf in de hand. Sneller beslissen, minder fouten of prettiger lezen heeft niemand bij deze mensen gemeten.',
        },
        {
          q: 'Jullie willen rapporten voortaan in een nieuwe stijl tekenen: gevuld voor werkelijk, omlijnd voor plan. Je wilt weten of lezers daar iets aan hebben. Wat is een eerlijke, kleine proef?',
          options: [
            'Vragen of de lezers de nieuwe stijl mooier vinden dan de oude',
            'Dezelfde lezers echte vragen laten beantwoorden met oud en nieuw',
            'Een studie van een verkoper aanhalen als bewijs voor deze afdeling',
            'Tellen hoeveel minder pagina’s het rapport nu heeft',
          ],
          answer: 'Dezelfde lezers echte vragen laten beantwoorden met oud en nieuw',
          why: 'Zo zie je wat er met hun taken gebeurt. Mooi vinden of het aantal pagina’s zegt niets over lezen, en een studie van een ander is geen meting bij hen.',
        },
      ],
      practice: [
        {
          q: 'Je hebt een rapport in een nieuwe stijl getekend, met vaste vormen voor plan en werkelijk. Een lezer vindt die stijl “moeilijker”, maar beantwoordt jouw testvragen ermee even snel en goed als met de oude. Wat doe je?',
          options: [
            'Zijn oordeel negeren, want de meting zegt dat hij even snel is',
            'De meting herhalen tot hij het makkelijker vindt',
            'De hele omzetting stoppen omdat één lezer het moeilijk vindt',
            'Vragen wat hij moeilijk vindt en dat naast de meting leggen',
          ],
          answer: 'Vragen wat hij moeilijk vindt en dat naast de meting leggen',
          why: 'Hoe iets voelt en hoe snel het gaat, zijn twee dingen. Wat hij moeilijk vindt kan een echt punt zijn, bijvoorbeeld bij iets wat je niet hebt gemeten.',
        },
        {
          q: 'Zes lezers beantwoordden dezelfde vragen met oud en nieuw. Vijf waren met het nieuwe rapport sneller. Wat schrijf je aan het afdelingshoofd?',
          options: [
            '“De nieuwe stijl leest sneller, dat hebben we nu zelf gemeten.”',
            '“Vijf van de zes waren sneller; voor anderen weten we het niet.”',
            '“Zes lezers is te weinig, dus de proef heeft niets opgeleverd.”',
            '“De afdeling zal met de nieuwe stijl sneller besluiten nemen.”',
          ],
          answer: '“Vijf van de zes waren sneller; voor anderen weten we het niet.”',
          why: 'Je zegt wat je zag, bij wie, en waar het ophoudt. Zes lezers zijn een aanwijzing. Van lezen naar besluiten is nog een stap, en die heb je niet gemeten.',
        },
        {
          kind: 'match',
          q: 'Jullie vaste vormen voor grafieken staan op één pagina, de huisregel. Wijkt een grafiek daarvan af, dan schrijf je dat erbij. Drie van die notities zijn niet compleet. Koppel elke notitie aan wat eraan ontbreekt.',
          pairs: [
            ['“Grafiek 4 wijkt af. Het afdelingshoofd zei ja. In juni kijken we weer.”', 'De reden'],
            ['“Grafiek 4 wijkt af, de klant leest hem zo. In juni kijken we weer.”', 'Wie ja zei'],
            ['“Grafiek 4 wijkt af, de klant leest hem zo. Het afdelingshoofd zei ja.”', 'Wanneer je weer kijkt'],
          ],
          why: 'Mist de reden, dan kan niemand later zien of ze nog geldt. Mist de naam, dan weet niemand wie het besloot. Mist de datum, dan blijft de uitzondering voor altijd.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. De teamleider van de afdeling klantaanvragen zegt: “Na twee weken wil ik terug. Iedereen klaagt dat het nieuwe rapport trager leest.” Je projectleider vraagt jou te reageren.',
        ask: 'Wat zeg je?',
        model: 'Dat wil ik serieus nemen. Bij welke vragen gaat het trager, en voor wie? Misschien helpt een tabel voor wie losse aanvragen opzoekt. Zullen we nog twee weken beide leveren en dan op een paar echte vragen kijken? Daarna besluit u met het afdelingshoofd, en ik bespreek het met mijn projectleider.',
        rubric: ['Neemt de klacht serieus en vraagt door naar taken', 'Biedt een tabel of proefperiode met einddatum', 'Laat het besluit bij de klant en betrekt de projectleider'],
        pushback: {
          lines: ['Het onderzoek zei toch dat het sneller was?', 'En als het na twee weken nog zo is?'],
          model: 'Er was een klein onderzoek waarin de meesten sneller waren, maar iets opzoeken ging trager, en het waren niet uw mensen. Daarom kijken we naar uw eigen vragen. Blijft het trager, dan passen we dat deel aan of houden daar de oude vorm, en dat schrijven we op.',
          rubric: ['Geeft de studie niet meer waarde dan ze heeft', 'Zegt wat er gebeurt als het niet verbetert', 'Belooft geen uitkomst'],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je de rapporten van één afdeling omzet en wat je niet belooft.',
      terms: [
        { term: 'Omzetten', def: 'Bestaande rapporten in de afgesproken stijl zetten, met dezelfde cijfers.' },
        { term: 'Uitzondering', def: 'Een plek waar de afspraak bewust niet geldt, met reden en einddatum.' },
        { term: 'Proefperiode', def: 'Een afgesproken tijd waarin oud en nieuw naast elkaar bestaan.' },
      ],
    },
  ],
};

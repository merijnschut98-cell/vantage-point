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
            'In rapporten komen vooral vier soorten cijfers voor. Werkelijk: wat er echt is gebeurd. Plan: wat je van tevoren wilde halen (soms heet het budget). Vorig jaar: wat er in dezelfde periode een jaar eerder echt gebeurde. Verwachting (vaak “forecast”): wat je nu denkt dat er gaat gebeuren.\n\nWerkelijk en vorig jaar zijn gemeten. Plan en verwachting zijn nog niet gebeurd.',
          ],
          why: ['Een lezer weegt een gemeten cijfer anders dan een wens of een schatting. Daarom moet hij in één blik weten welke hij ziet.'],
          simpler: ['Denk aan een wandeling. Wat je gelopen hebt, wat je wilde lopen, wat je vorige keer liep en waar je denkt uit te komen: vier verschillende afstanden.'],
          ask: ['r0', 'r1'],
        },
        {
          id: 'forms',
          title: 'Eén vaste vorm per soort',
          teach: [
            'Spreek af hoe elke soort eruitziet en houd dat op elke pagina vol. Een veelgebruikte keuze: werkelijk is gevuld, vorig jaar lichter (vaag) gevuld, plan omlijnd, verwachting gearceerd (schuine streepjes).\n\nZet ook de naam bij de reeks. In de grafiek staat links kwartaal drie, dat voorbij is, en rechts kwartaal vier, dat nog komt. Daarom staat werkelijk alleen links en verwachting alleen rechts.',
          ],
          why: ['Met een vaste vorm leert de lezer de legenda één keer. Daarna herkent hij de soort voordat hij de woorden leest.'],
          simpler: ['Denk aan verkeersborden. Een rond bord met rode rand betekent in elke straat een verbod. Je hoeft het niet per straat opnieuw te leren.'],
          pictures: [
            {
              id: 'perf.dashboards.samelook.four',
              alt: 'Staven voor kwartaal drie en vier: vorig jaar lichter, plan omlijnd, werkelijk gevuld in kwartaal drie, verwachting gearceerd in kwartaal vier.',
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
            text: 'Verzonnen voorbeeld. Een onderdelenfabrikant heeft een maandrapport. Op pagina 1 (leveringen) is werkelijk gevuld en plan omlijnd. Op pagina 2 (reparaties) is het andersom.\n\nStap 1: je zoekt per pagina welke vorm bij werkelijk en plan hoort. Stap 2: je ziet dat ze wisselen. Stap 3: je laat de maker beide pagina’s zien en vraagt op alle pagina’s dezelfde vorm: werkelijk gevuld, plan omlijnd. De cijfers blijven zoals ze zijn.',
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
          q: 'Je tekent een rapport met werkelijk gevuld en plan omlijnd. Er komt een reeks met de verwachting bij. Wat past?',
          options: [
            'Ook gevuld, want de verwachting volgt uit de gemeten cijfers',
            'Ook omlijnd, want de verwachting is net als het plan niet gebeurd',
            'Een eigen vorm, bijvoorbeeld gearceerd, op elke pagina gelijk',
            'Per pagina de vorm die daar het beste uitkomt, met een legenda',
          ],
          answer: 'Een eigen vorm, bijvoorbeeld gearceerd, op elke pagina gelijk',
          why: 'Een verwachting is iets anders dan een meting of een plan. Ze krijgt een eigen vorm, en die blijft gelijk, anders leest de lezer haar telkens opnieuw.',
        },
        {
          q: 'Een maker geeft het plan per pagina een andere vorm, steeds met een legenda erbij. Waarom is dat niet genoeg?',
          options: [
            'De lezer moet op elke pagina opnieuw uitzoeken wat hij ziet',
            'Een legenda mag volgens de regels niet op een rapportpagina',
            'De legenda neemt te veel plaats in om de cijfers te tonen',
            'Het plan is op elke pagina een ander getal, niet een andere soort',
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
          q: 'Je ziet dat op pagina 3 plan en werkelijk van vorm zijn gewisseld. Jij hebt het rapport niet gemaakt. Wat doe je?',
          options: [
            'In je eigen kopie pagina 3 aanpassen en die doorsturen',
            'Onder pagina 3 een zin zetten dat de vormen daar zijn omgedraaid',
            'De maker beide pagina’s tonen en vragen overal dezelfde vorm te gebruiken',
            'Niets zeggen, want de cijfers op de pagina kloppen wel',
          ],
          answer: 'De maker beide pagina’s tonen en vragen overal dezelfde vorm te gebruiken',
          why: 'De maker kan het bij de bron goed zetten. Een eigen kopie of een zinnetje eronder laat twee versies bestaan of laat de lezer zelf opletten.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Een collega wil het plan in het hele rapport als gevulde staaf tekenen, werkelijk omlijnd. Elke pagina gelijk. Wat is het beste antwoord?',
          options: [
            '“Prima, zolang het overal gelijk is, leest niemand het verkeerd.”',
            '“Draai het liever om: gevuld lezen mensen meestal als wat gemeten is.”',
            '“Doe het per pagina anders, dan valt het plan goed op.”',
            '“Laat de vorm weg en zet bij de staven getallen.”',
          ],
          answer: '“Draai het liever om: gevuld lezen mensen meestal als wat gemeten is.”',
          close: '“Prima, zolang het overal gelijk is, leest niemand het verkeerd.”',
          why: 'Gelijk houden is het belangrijkste. Maar een nieuwe lezer of een ander rapport verwacht vaak gevuld voor gemeten. Met de gangbare keuze voorkom je verwarring daarbuiten.',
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
      gist: 'Laat het verschil zelf zien, kleur het naar goed of slecht en zet er een teken of woord bij.',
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
            'Kleur een afwijking naar wat ze betekent: groen voor goed, rood voor slecht. Een plus is bij omzet goed en bij kosten slecht. Spreek per cijfer af welke kant goed is, met de eigenaar ervan.\n\nRood zegt: slechter dan plan. Of je dan een oorzaak zoekt, is een andere vraag (“Een prestatiebord dat stuurt”). In de grafiek staan alleen de verschillen, met goed of slecht in woorden.',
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
            text: 'Verzonnen voorbeeld. De onderhoudsdienst van een netbeheerder had in maart een plan van 50 duizend euro en gaf 56 duizend uit.\n\nStap 1: verschil = werkelijk min plan = 56 min 50 = plus 6 duizend. Stap 2: meer kosten is slecht, dus rood, met het woord “slecht”. Stap 3: het programma toont erbij 12 procent boven plan. Die deling hoef je niet zelf te doen.\n\nIn februari was het verschil min 2: lagere kosten, dus goed. Als dat komt door uitgesteld werk, schrijf dat er dan bij.',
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
            'Geef elke afwijking naast de kleur ook een teken of woord: plus of min, “goed” of “slecht”. Ongeveer 1 op de 12 mannen van Europese afkomst ziet rood en groen slecht uit elkaar. Ook een zwart-witte afdruk of felle zon op een telefoon haalt de kleur weg.\n\nTest het: maak het scherm grijs. Kun je nog zien wat goed is en wat niet?',
          ],
          why: ['Kleur is snel, maar niet iedereen ziet haar. Een woord of teken werkt in elk geval.'],
          simpler: ['Een verkeerslicht kun je ook lezen aan de plek: boven is stop. Zo geef je de lezer een tweede houvast.'],
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Alles wat groen is, is toch goed nieuws?”',
      recall: [
        {
          q: 'Een magazijn had een plan van 30 klachten en kreeg er 34. Hoe zet je dat in het rapport?',
          options: ['Plus 4, goed', 'Min 4, goed', 'Plus 4, slecht', 'Min 4, slecht'],
          answer: 'Plus 4, slecht',
          why: 'Werkelijk min plan is 34 min 30, dus plus 4. Meer klachten dan gepland is slecht.',
        },
        {
          q: 'De teamleider ziet 12 procent meer overuren dan vorige week en zegt: “Dat is een grote afwijking.” Wat vraag je eerst?',
          options: [
            '“Wat gaat u deze week doen om de overuren terug te brengen?”',
            '“Welke medewerker heeft de meeste overuren gemaakt deze week?”',
            '“Zullen we de overuren voortaan in een rode kleur tonen?”',
            '“Waarmee vergelijkt u: met het plan of met de week ervoor?”',
          ],
          answer: '“Waarmee vergelijkt u: met het plan of met de week ervoor?”',
          why: 'Een afwijking gaat hier over het plan. Een verschil met vorige week kan gewone spreiding zijn. Eerst weten waarmee er is vergeleken.',
        },
        {
          kind: 'all',
          q: 'In welke gevallen kleur je de afwijking rood? Kies alle juiste.',
          options: [
            'De uitval ligt 3 procent hoger dan gepland',
            'De omzet ligt 5 procent hoger dan gepland',
            'De levering op tijd ligt 4 procent lager dan gepland',
            'De energiekosten liggen 6 procent lager dan gepland',
          ],
          answers: ['De uitval ligt 3 procent hoger dan gepland', 'De levering op tijd ligt 4 procent lager dan gepland'],
          why: 'Meer uitval en minder op tijd geleverd zijn slecht. Hogere omzet en lagere kosten zijn gunstig.',
        },
        {
          kind: 'match',
          q: 'Koppel elke afwijking aan het oordeel.',
          pairs: [
            ['Kosten: plus 8 duizend', 'Slecht: we gaven meer uit'],
            ['Omzet: plus 8 duizend', 'Goed: we verkochten meer'],
            ['Kosten: min 8 duizend', 'Goed: we gaven minder uit'],
            ['Omzet: min 8 duizend', 'Slecht: we verkochten minder'],
          ],
          why: 'Het teken zegt de richting, het soort cijfer zegt het oordeel.',
        },
        {
          q: 'Twee teams krijgen elk een grafiek met hun afwijking per week. Het programma geeft team A een schaal tot 5 en team B tot 50. Wat doe je?',
          options: [
            'Beide grafieken op dezelfde schaal zetten, zodat lengtes vergelijkbaar zijn',
            'De grafieken hun eigen schaal laten houden, want dan zie je de details',
            'Beide grafieken een andere kleur geven, zodat ze niet worden verward',
            'De grafiek van team B kleiner maken, zodat de staven korter worden',
          ],
          answer: 'Beide grafieken op dezelfde schaal zetten, zodat lengtes vergelijkbaar zijn',
          why: 'Zonder gelijke schaal lijkt een verschil van 4 bij team A groter dan een van 30 bij team B.',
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
          q: 'Bij een perserij is meer productie goed; meer uitval, overuren en klachten zijn slecht. Welke rijen zijn slecht nieuws? Kies alle juiste.',
          options: ['Uitval', 'Productie', 'Overuren', 'Klachten'],
          answers: ['Productie', 'Overuren'],
          why: 'Uitval ligt 4 procent lager dan het plan: goed. Productie ligt 6 procent lager en overuren 8 procent hoger: beide slecht. Minder klachten is goed.',
        },
        {
          q: 'Je maakt het scherm even grijs en ziet niet meer welke afwijking goed is. Wat ontbreekt?',
          options: [
            'Een teken of woord dat het oordeel ook zonder kleur laat zien',
            'Een grotere letter voor de getallen op de assen',
            'Een tweede kleur naast rood en groen voor neutrale cijfers',
            'Een legenda die bovenaan de grafiek de kleuren benoemt',
          ],
          answer: 'Een teken of woord dat het oordeel ook zonder kleur laat zien',
          why: 'In grijs zijn alle kleuren weg, ook in de legenda. Alleen een teken of woord bij de waarde blijft leesbaar.',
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
        { term: 'Spreiding', def: 'Hoeveel een cijfer uit zichzelf op en neer beweegt.' },
        { term: 'Gunstige afwijking', def: 'Een verschil met het plan dat goed is, zoals lagere kosten of hogere omzet.' },
        { term: 'Gelijke schaal', def: 'Dezelfde lengte betekent in beide grafieken hetzelfde verschil.' },
      ],
    },
    {
      id: 'perf.dashboards.standard',
      gist: 'Kies bewust: een gepubliceerde standaard, een huisregel op één pagina of de standaardinstelling en beloof niet meer dan bekend is.',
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
          why: 'Er zijn een paar kleine onderzoeken met beperkte opzet. Vaste betekenis is nuttig, maar een belofte over snelheid gaat verder dan wat is gemeten.',
        },
      ],
      parts: [
        {
          id: 'choices',
          title: 'Drie keuzes',
          teach: [
            'Er zijn grofweg drie keuzes. Een gepubliceerde standaard, zoals IBCS (International Business Communication Standards), een openbare afspraak over hoe zakelijke rapporten eruitzien. Sinds juni 2026 is er ook een ISO-norm, ISO 24896, voor notatie in bedrijfsrapportages, gebaseerd op IBCS. Een huisregel op één pagina: je eigen korte afspraak. Of de instelling van het programma zoals die is: de standaardinstelling.',
            'In de tabel zie je per keuze wat ze levert en kost. Gepubliceerde standaard: al uitgewerkt, kost leertijd. Huisregel op één pagina: kort en eigen, maar iemand moet het bijhouden. Instelling van het programma: meteen klaar, maar het uiterlijk kan verschillen, omdat een programma vaak kleuren geeft op volgorde van de reeksen.',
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
            'Wat zeker is: afgesproken is afgesproken, en een nieuwe collega kan het opzoeken. Over sneller lezen weten wij weinig. Een labonderzoek met 90 studenten, uitgegeven door een adviesbureau dat zulke ontwerpen verkoopt, meldt sneller en beter; wij zagen alleen de samenvatting.',
            'Een studie met twaalf medewerkers van één bedrijf vergeleek een dashboard dat volgens IBCS was herbouwd met het oude. Ze waren gemiddeld sneller en over alle taken samen even vaak goed. Eén artikel opzoeken ging trager en met meer fouten. Het ging om het hele ontwerp, niet om de vormen alleen.',
          ],
          why: [
            'Wie een bron verkoopt wat hij onderzocht, heeft er belang bij. Dat maakt het niet fout, wel een reden om voorzichtig te zijn.',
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
          why: ['Wie op de telefoon andere vormen of kleuren gebruikt, moet de lezer twee keer iets laten leren.'],
          simpler: ['Een reisgids in zakformaat laat de grote foto’s weg, maar de plattegrond, de tekens erop en de uitleg van die tekens blijven gewoon hetzelfde.'],
          ask: ['r4', 'c0'],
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
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Er is toch nu een ISO-norm? Dan doen we dat gewoon.”',
      recall: [
        {
          kind: 'all',
          q: 'Je legt de klant voor wat een huisregel op één pagina kost. Wat noem je? Kies alle juiste.',
          options: [
            'Iemand moet hem bijhouden als er iets verandert',
            'Anderen buiten het bedrijf kennen hem niet',
            'Hij is per definitie slechter dan een gepubliceerde standaard',
            'Er moet in het begin samen over worden beslist',
          ],
          answers: ['Iemand moet hem bijhouden als er iets verandert', 'Anderen buiten het bedrijf kennen hem niet', 'Er moet in het begin samen over worden beslist'],
          why: 'Beheer, bekendheid en een gezamenlijke keuze zijn echte kosten. Of hij slechter is, hangt af van wat de klant nodig heeft.',
        },
        {
          q: 'Een kleine afdeling van acht mensen gebruikt één rapport per week, alleen intern. Niemand wil een handboek. Wat stel je voor?',
          options: [
            'De volledige internationale norm invoeren, met een cursus voor iedereen',
            'De instellingen van het programma laten staan en per rapport kiezen',
            'Het rapport laten zoals het is tot de afdeling groter wordt',
            'Een huisregel op één pagina met een vaste vorm per soort cijfer',
          ],
          answer: 'Een huisregel op één pagina met een vaste vorm per soort cijfer',
          why: 'Bij weinig lezers en weinig rapporten is een korte eigen afspraak genoeg. De norm kost veel tijd, en niets afspreken laat de vormen per rapport wisselen.',
        },
        {
          q: 'De directeur vraagt: “Lezen onze mensen met IBCS sneller?” Welk antwoord is eerlijk?',
          options: [
            '“Ja, in een studie met 90 studenten is dat duidelijk bewezen.”',
            '“Nee, een studie met twaalf medewerkers laat juist zien dat het trager is.”',
            '“Dat weet ik niet voor uw mensen; de onderzoeken zijn klein en gemengd.”',
            '“Ja, want het is inmiddels een ISO-norm en die zijn getest.”',
          ],
          answer: '“Dat weet ik niet voor uw mensen; de onderzoeken zijn klein en gemengd.”',
          why: 'De ene studie komt van een verkoper en de andere had twaalf mensen met een uitzondering bij het opzoeken. Een norm is geen bewijs dat lezen sneller gaat.',
        },
        {
          q: 'De merkkleur van een klant is rood en hij wil rode staven voor alle werkelijke cijfers. Wat doe je?',
          options: [
            'De rode staven tekenen, want de huisstijl gaat voor de cijfers',
            'Zelf een andere merkkleur kiezen en die in de rapporten gebruiken',
            'Rood houden en eronder schrijven dat rood hier niet slecht betekent',
            'De merkkleur in kop en logo voorstellen, de staven rustig',
          ],
          answer: 'De merkkleur in kop en logo voorstellen, de staven rustig',
          why: 'Rood leest als “slecht”. Een zin eronder helpt niet bij elke blik, en een merkkleur wijzigen is niet aan jou.',
        },
        {
          q: 'Een rapport wordt op de telefoon gelezen en moet kleiner. Wat laat je als eerste weg?',
          options: [
            'De plus en min bij de afwijkingen, want de kleur zegt genoeg',
            'De namen bij de reeksen, want de vormen zijn bekend',
            'De rasterlijnen en de maanden van lang geleden',
            'De periode, want iedereen weet om welke maand het gaat',
          ],
          answer: 'De rasterlijnen en de maanden van lang geleden',
          why: 'Die dragen de betekenis niet. Tekens, namen en periode heeft een lezer nodig om het cijfer goed te lezen.',
        },
        {
          kind: 'best',
          q: 'Je twijfelt tussen een gepubliceerde standaard en een huisregel. De klant heeft geen beheerder en weinig tijd. Wat is de beste eerste stap?',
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
          q: 'Een collega zegt tegen de klant: “Wij werken volgens ISO 24896.” De rapporten volgen alleen de vaste vormen uit jullie huisregel. Wat is het probleem?',
          options: [
            'De norm bestaat niet en mag dus niet worden genoemd',
            'Jullie beloven meer dan wat de huisregel werkelijk doet',
            'Het noemen van een norm is een zaak van de directie',
            'De huisregel is beter en de norm hoeft niet genoemd te worden',
          ],
          answer: 'Jullie beloven meer dan wat de huisregel werkelijk doet',
          why: 'Een paar vormen overnemen is niet hetzelfde als de norm volgen. Zeg wat je wel doet: je eigen regel, gebaseerd op enkele van die vormen.',
        },
        {
          kind: 'order',
          q: 'Zet de stappen van een keuze op volgorde.',
          items: ['Vraag wie de rapporten leest', 'Vraag wie de afspraak bijhoudt', 'Kijk of het programma het kan', 'Leg de keuze met prijs voor aan de klant'],
          why: 'Eerst wie leest en wie beheert, dan of het technisch kan, en pas dan de keuze die de klant maakt.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Een controller bij een netbeheerder zegt: “Ik wil die ISO-norm. Dan hoeven we niet meer te discussiëren.” Je bent erbij met je projectleider.',
        ask: 'Wat zeg je?',
        model: 'Een norm kan de discussie over vormen beslechten, dat is een voordeel. Dan moet wel iemand hem bijhouden en de rapporten aanpassen, en het programma moet het kunnen. We kennen de inhoud van de ISO-tekst niet in detail. Zullen we eerst vragen wie de rapporten leest en wie ze beheert, en dan met mijn projectleider de keuzes voorleggen?',
        rubric: ['Erkent het voordeel van een norm', 'Noemt de kosten en wat jullie niet weten', 'Stelt vragen vóór de keuze en laat die bij de klant'],
        pushback: {
          lines: ['Iedereen gaat toch naar ISO. Waarom zou je iets zelf verzinnen?', 'Dan lezen we tenminste sneller.'],
          model: 'Een norm kiezen kan heel verstandig zijn, zeker als u met buitenstaanders deelt. Ik zou er alleen geen snelheid bij beloven: de onderzoeken die ik ken zijn klein. We kunnen samen op een paar echte vragen kijken hoe uw mensen nu lezen, en daarna met de nieuwe vorm.',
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
          q: 'Een afdeling heeft twaalf rapporten en wil ze naar de nieuwe stijl. Je projectleider vraagt met welke je zou beginnen. Wat stel je voor?',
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
            'Begin niet met het grootste rapport. Kies er een dat elke week wordt gebruikt en een eigenaar heeft die de nieuwe stijl wil. Dan merk je snel wat werkt en krijg je antwoorden.\n\nHoud het bij één afdeling. Lukt het daar, dan is er iets om te laten zien. Stem de keuze af met het afdelingshoofd en je projectleider; jij stelt voor.',
          ],
          why: ['Een rapport dat niemand leest, leert je niets. Een rapport zonder eigenaar blijft na de proef liggen.'],
          simpler: ['Verbouw je een huis, dan begin je met de kamer die je elke dag gebruikt en waar iemand mee wil denken, niet met de zolder.'],
          ask: ['r0'],
        },
        {
          id: 'sidebyside',
          title: 'Oud en nieuw naast elkaar',
          teach: [
            'Lever een paar weken lang oud en nieuw naast elkaar, met dezelfde cijfers. In de grafiek staat links het oude rapport en rechts het nieuwe: het oude gaf plan gevuld en werkelijk vaag, het nieuwe werkelijk gevuld en plan omlijnd.\n\nZeg vooraf hoelang dit duurt en wie dan beslist. Zonder einddatum blijven beide bestaan en leest iedereen het oude.',
          ],
          why: ['Lezers kunnen controleren of er niets is weggevallen. Dat scheelt wantrouwen. Het kost wel tijdelijk dubbel werk.'],
          simpler: ['Bij een nieuwe route houd je de eerste keren de oude in je hoofd om te controleren. Na een paar ritten vertrouw je de nieuwe en laat je de oude los.'],
          pictures: [
            {
              id: 'perf.dashboards.convert.oldnew',
              alt: 'Twee panelen met dezelfde cijfers van team Noord en Zuid: oud met werkelijk lichter en plan gevuld, nieuw met werkelijk gevuld en plan omlijnd.',
            },
          ],
          ask: ['r1'],
        },
        {
          id: 'slower',
          title: 'Lezers die het trager vinden',
          teach: [
            'Zegt een ervaren lezer “ik ben nu trager”, neem dat serieus. Uit ervaring, niet uit onderzoek: laat hem het een paar weken proberen en kijk dan samen op echte vragen.\n\nIn het onderzoek met twaalf medewerkers vonden zij het oude scherm makkelijker, ook al waren de meesten op het nieuwe sneller. Iets opzoeken ging trager. Houd voor wie losse items opzoekt een tabel.',
          ],
          why: ['“Lastiger” en “trager” zijn niet hetzelfde. Meet het bij de taken die hij echt doet, dan weet je wat je moet aanpassen.'],
          simpler: ['Een nieuw toetsenbord voelt de eerste dagen onhandig. Of je er echt trager mee typt, zie je pas als je het telt.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'exception',
          title: 'Wie een uitzondering toestaat',
          teach: [
            'Er komen uitzonderingen: een rapport voor een klant, een grafiek die de vorm niet kan. Spreek vooraf af wie ja mag zeggen: meestal de eigenaar van de huisregel, op afdelingsniveau het afdelingshoofd of wie dat aanwijst. Jij beslist niet zelf.\n\nSchrijf op de huisregel wat de uitzondering is, waarom, wie ja zei en wanneer je opnieuw kijkt.',
          ],
          why: ['Zonder afspraak ontstaan stille uitzonderingen. Na een jaar volgt niemand de regel meer en weet niemand waarom.'],
          simpler: ['Wie later thuis mag komen, spreekt dat af met een ouder, met een reden en voor die ene avond. Het wordt geen nieuwe huisregel.'],
          ask: ['r3', 'c2'],
        },
        {
          id: 'promise',
          title: 'Wat je eerlijk kunt beloven',
          teach: [
            'Beloof wat in je eigen hand ligt: in deze rapporten ziet elke soort cijfer er overal hetzelfde uit, en goed en slecht zijn te zien zonder kleur. Beloof geen sneller of beter beslissen: de onderzoeken zijn klein, en in één ervan is een heel ontwerp vergeleken, niet alleen de vormen.\n\nWil het afdelingshoofd meer weten, meet dan zelf: een paar vragen, oud en nieuw, met dezelfde lezers. Dat is geen bewijs, wel een aanwijzing.',
          ],
          why: ['Een belofte die niet uitkomt, kost vertrouwen in de hele verandering, ook in wat wel werkt.'],
          simpler: ['Een monteur belooft dat hij de lekkende kraan vervangt en dat ze daarna dicht blijft. Hij belooft niet dat je waterrekening halveert.'],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. De afdeling klantaanvragen van een netbeheerder. Rapport A: een dik maandpakket, bijgehouden door iemand die vertrekt. Rapport B: het weekoverzicht met open aanvragen, elke maandag gebruikt, de teamleider wil het. Rapport C: een lijst waarin medewerkers één aanvraag opzoeken.',
            ask: 'Met welk rapport begin je en wat doe je met de andere twee?',
            reveal: 'Begin met B: wekelijks gebruik en een eigenaar die wil. A wacht tot er een nieuwe eigenaar is. C blijft een tabel: daar zoekt men losse aanvragen op; neem alleen de vaste namen en tekens over. Leg dit voor aan het afdelingshoofd, met je projectleider, en zeg wat je niet belooft.',
          },
          ask: ['r4', 'r5', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Vroeger zag ik het in één keer, nu moet ik zoeken.”',
      recall: [
        {
          q: 'Een afdeling heeft drie kandidaten om mee te beginnen. Welke kies je voor de proef?',
          options: [
            'Het rapport voor de directie, omdat dat de meeste aandacht krijgt',
            'Een oud rapport dat niemand meer opent en dus veilig is',
            'Het weekrapport dat het team gebruikt en de planner wil verbeteren',
            'Het dikste rapport, zodat de meeste pagina’s tegelijk goed staan',
          ],
          answer: 'Het weekrapport dat het team gebruikt en de planner wil verbeteren',
          why: 'Het wordt wekelijks gebruikt en heeft iemand die de verbetering wil. De directie, een ongebruikt of een dik rapport geven pas laat of geen antwoord.',
        },
        {
          q: 'Na drie weken oud en nieuw naast elkaar leest iedereen nog het oude. Er was geen einddatum. Wat doe je?',
          options: [
            'Het oude rapport zonder bericht uit de map halen',
            'Het nieuwe rapport terugtrekken, omdat niemand het wil',
            'Beide laten bestaan, want iedereen leest wat hem past',
            'Een datum voor de keuze afspreken met de eigenaar',
          ],
          answer: 'Een datum voor de keuze afspreken met de eigenaar',
          why: 'Zonder einddatum is er geen reden om te wisselen. Stil weghalen wekt wantrouwen, en direct intrekken weet je niet, want niemand heeft het echt geprobeerd.',
        },
        {
          q: 'Een ervaren planner zegt: “Ik zoek nu trager op welke order waar ligt.” Wat stel je voor?',
          options: [
            'Voor opzoeken een tabel houden, verder de nieuwe stijl',
            'Zeggen dat hij eraan went en niets aanpassen',
            'De nieuwe stijl voor de hele afdeling terugdraaien',
            'Hem een eigen kleurenschema geven dat hij zelf kiest',
          ],
          answer: 'Voor opzoeken een tabel houden, verder de nieuwe stijl',
          why: 'Opzoeken is een ander gebruik dan kijken, en daar past een tabel. “Je went er wel aan” gaat niet in op zijn taak; alles terugdraaien of een eigen schema maakt de afspraak kapot.',
        },
        {
          kind: 'all',
          q: 'Een teamleider wil één grafiek in het rapport anders, voor een klant. Wat hoort erbij? Kies alle juiste.',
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
          q: 'Het afdelingshoofd vraagt: “Wat kun je me beloven als we omzetten?” Wat zeg je?',
          options: [
            '“Dat uw mensen ongeveer de helft sneller beslissingen nemen.”',
            '“Dat er minder fouten worden gemaakt bij het lezen van de cijfers.”',
            '“Dat plan en werkelijk in deze rapporten overal dezelfde vorm hebben.”',
            '“Dat niemand na een maand nog vragen over de cijfers heeft.”',
          ],
          answer: '“Dat plan en werkelijk in deze rapporten overal dezelfde vorm hebben.”',
          why: 'Dat heb je zelf in de hand. Sneller beslissen, minder fouten of geen vragen is niet gemeten voor deze mensen.',
        },
        {
          q: 'Je wilt weten of de nieuwe stijl helpt. Wat is een eerlijke, kleine proef?',
          options: [
            'Vragen of de lezers de nieuwe stijl mooier vinden dan de oude',
            'Dezelfde lezers echte vragen laten doen met oud en nieuw',
            'Een studie van een verkoper aanhalen als bewijs voor deze afdeling',
            'Tellen hoeveel minder pagina’s het rapport nu heeft',
          ],
          answer: 'Dezelfde lezers echte vragen laten doen met oud en nieuw',
          why: 'Zo zie je wat er met hun taken gebeurt. Mooi vinden of het aantal pagina’s zegt niets over lezen, en een studie van een ander is geen meting bij hen.',
        },
      ],
      practice: [
        {
          q: 'Een lezer vindt de nieuwe stijl “moeilijker”, maar beantwoordt jouw vragen er even snel en goed mee. Wat doe je?',
          options: [
            'Zijn oordeel negeren, want de meting zegt dat hij even snel is',
            'De meting herhalen tot hij het makkelijker vindt',
            'De hele omzetting stoppen omdat één lezer het moeilijk vindt',
            'Vragen wat hij moeilijk vindt en dat naast de meting leggen',
          ],
          answer: 'Vragen wat hij moeilijk vindt en dat naast de meting leggen',
          why: 'Beleving en snelheid zijn twee dingen. Wat hij moeilijk vindt kan een echt punt zijn, bijvoorbeeld bij iets wat je niet hebt gemeten.',
        },
        {
          kind: 'all',
          q: 'Welke punten leg je vast bij een uitzondering op de huisregel? Kies alle juiste.',
          options: ['De reden', 'Wie ja heeft gezegd', 'De lievelingskleur van de lezer', 'Wanneer je opnieuw kijkt'],
          answers: ['De reden', 'Wie ja heeft gezegd', 'Wanneer je opnieuw kijkt'],
          why: 'Reden, besluit en datum maken dat de uitzondering later te controleren is. Smaak is geen reden.',
        },
        {
          kind: 'match',
          q: 'Koppel elk geval in de afdeling aan wat je voorstelt.',
          pairs: [
            ['Een wekelijks rapport met een eigenaar die wil', 'Hiermee beginnen'],
            ['Een lijst om losse aanvragen in op te zoeken', 'Een tabel houden'],
            ['Een grafiek die voor een klant anders moet', 'Vragen wie een uitzondering mag toestaan'],
            ['Een ervaren lezer zegt dat hij trager is', 'Een paar weken proberen en samen kijken'],
          ],
          why: 'Elk geval vraagt iets anders: beginnen waar het gebruikt wordt, opzoeken respecteren, uitzonderingen laten besluiten en klachten toetsen op echte vragen.',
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

// Model cards of pm.portfolio (programmes and governance): the picture that belongs to a model a lesson explains
// (src/ui/modelcard.js). Loaded with the lesson. source: the page for the form and the maker, opened on 27 December 2026,
// not shown in the app. The numbers in the drawings are ours, or the lesson's own where the drawing shows its programme.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'pm.portfolio.programme.dependencies': {
    shape: 'patches',
    name: L('Programma: stuur op de naden', 'Programme: steer the seams'),
    own: true,
    alt: L('Een doel: afgezegde klussen van 14% naar 8%. Daaronder drie projecten onder elkaar met een gestikte naad ertussen. Een vierde project valt erbuiten.', 'A goal: cancelled jobs from 14% to 8%. Below it three projects with a stitched seam between each. A fourth project falls outside.'),
    draw: {
      goal: L('afgezegde klussen', 'cancelled jobs'), from: 14, to: 8,
      programme: L('programma', 'programme'),
      projects: [L('gereedheidscheck', 'readiness check'), L('materiaalpakketten', 'materials kits'), L('planningstool', 'planning tool')],
      seam: L('naad', 'seam'),
      outside: L('niet voor dit doel', 'not needed for this goal'),
    },
    parts: [
      P('Programma', 'Programme', 'De projecten die je samen stuurt. Alleen samen krijgen ze het aantal afgezegde klussen omlaag.', 'The projects you steer together. Only together do they bring down the number of cancelled jobs.'),
      P('Naad', 'Seam', 'Hier heeft een project iets van een ander nodig, zoals gegevens of mensen. Geen enkel projectplan dekt dat.', 'Here one project needs something from another, such as data or people. No single project plan covers it.'),
      P('Portfolio', 'Portfolio', 'De lijst met alle projecten. Het project onderaan staat er ook op, maar is niet voor dit doel.', 'The list of all projects. The bottom one is on it too, but not needed for this goal.'),
    ],
    work: L('De teams van de materiaalpakketten en de planningstool rekenen in dezelfde weken op dezelfde twee planners. In elk plan apart klopt alles. Alleen wie op de naad let, ziet dat het samen niet kan.', 'The materials kits team and the planning tool team count on the same two planners in the same weeks. Each plan looks fine by itself. Only someone watching the seam sees that both cannot happen.'),
  },

  'pm.portfolio.msp.benefits': {
    shape: 'landings',
    name: L('Tranches: blok voor blok live', 'Tranches: live block by block'),
    // MSP courseware of QA and AXELOS (the owner of MSP then), 2016: "Managing the Tranches"; a tranche is the moment when "outcomes
    // have been delivered and benefits realisation can commence", with a review by the sponsoring group at its end.
    source: 'https://www.qa.com/courseware/pcw/pcw-pbpmspp-v4_6.pdf',
    by: L('Uit MSP, de Britse methode voor programma’s', 'From MSP, the British method for programmes'),
    alt: L('Drie tranches op een tijdbalk van 24 maanden. Na de bouw is elke tranche in gebruik, met een review in maand 9, 16 en 24.', 'Three tranches on a time bar of 24 months. After building, each tranche is in use, with a review in months 9, 16 and 24.'),
    draw: {
      tranches: [
        { name: L('financiën en inkoop', 'finance and purchasing'), length: 9 },
        { name: L('planning en productie', 'planning and production'), length: 7 },
        { name: L('andere twee fabrieken', 'the other two factories'), length: 8 },
      ],
      build: L('bouwen', 'building'), use: L('in gebruik', 'in use'), review: L('review', 'review'), month: L('maand', 'month'),
    },
    parts: [
      P('Bouwen', 'Building', 'Zolang de projecten van een tranche lopen, kosten ze alleen geld en leveren ze nog niets op.', 'While the projects of a tranche are running, they only cost money and bring in nothing yet.'),
      P('In gebruik', 'In use', 'Vanaf de livegang werken mensen ermee en komen de baten binnen, ook terwijl de volgende tranche wordt gebouwd.', 'From go-live people work with it and the benefits come in, even while the next tranche is built.'),
      P('Review', 'Review', 'Aan het eind van elke tranche kijkt de raad wat er bereikt is en beslist of het programma doorgaat.', 'At the end of each tranche the board looks at the results and decides whether to go on.'),
    ],
    work: L('Stopt de raad in maand 16, dan zijn twee tranches al in gebruik. De eerste fabriek houdt die en blijft de baten krijgen. Alleen de andere twee fabrieken krijgen het systeem niet.', 'If the board stops in month 16, two tranches are already in use. The first factory keeps them and keeps getting the benefits. Only the other two factories do not get the system.'),
  },

  'pm.portfolio.dependencies.merge': {
    shape: 'merge',
    name: L('Samenkomende paden', 'Converging paths'),
    own: true,
    alt: L('Drie paden met 90%, 90% en 80% kans komen samen in de go-live. Alle drie op tijd: 0,9 × 0,9 × 0,8, dat is 65%.', 'Three paths with a 90%, 90% and 80% chance meet at go-live. All three on time: 0.9 × 0.9 × 0.8, which is 65%.'),
    draw: {
      paths: [{ name: L('software', 'software'), chance: 90 }, { name: L('training', 'training'), chance: 90 }, { name: L('stamgegevens', 'master data'), chance: 80 }],
      milestone: L('go-live', 'go-live'),
      all: L('alle drie op tijd', 'all three on time'), late: L('te laat', 'late'),
    },
    parts: [
      P('Pad', 'Path', 'Een rij werk naar dezelfde mijlpaal. Het percentage is de kans dat dat pad op tijd is.', 'A line of work towards the same milestone. The percentage is the chance it is on time.'),
      P('Mijlpaal', 'Milestone', 'Die haal je alleen als alle drie op tijd zijn. Eén pad te laat, en je mist hem.', 'You only make it with all three on time. One late path, and you miss it.'),
      P('Vermenigvuldigen', 'Multiply', 'Je vermenigvuldigt de kansen. De uitkomst is lager dan die van het zwakste pad: dat is het samenloopeffect.', 'You multiply the chances. The result is lower than that of the weakest path: this is merge bias.'),
      P('Voorwaarde', 'Condition', 'Deze som klopt alleen als de paden niet van elkaar afhangen.', 'This sum only holds if the paths do not depend on each other.'),
    ],
    work: L('Software, training en stamgegevens lijken elk veilig. Toch haalt ongeveer één op de drie van zulke go-lives de datum niet.', 'Software, training and master data each look safe. Yet about one in three of such go-lives misses the date.'),
  },

  'pm.portfolio.tranches.review': {
    shape: 'glass',
    name: L('Veranderverzadiging: de stapel', 'Change saturation: the stack'),
    own: true,
    alt: L('Drie veranderingen voor de ploegleiders gestapeld: 3, 2 en 2 punten. De stapel van 7 steekt boven de grens van 5 uit.', 'Three changes for the shift leaders stacked: 3, 2 and 2 points. The stack of 7 rises above the limit of 5.'),
    draw: {
      group: L('ploegleiders', 'shift leaders'), points: L('punten', 'points'),
      layers: [
        { name: L('nieuw ERP-systeem', 'new ERP system'), points: 3 },
        { name: L('nieuwe ploegoverdracht', 'new shift handover'), points: 2 },
        { name: L('nieuwe werkvergunning', 'new work permit'), points: 2 },
      ],
      limit: 5, limitName: L('grens', 'limit'),
    },
    parts: [
      P('Punten', 'Points', 'Elke verandering in dit kwartaal krijgt 0 tot 3 punten voor hoe hard die de groep raakt.', 'Each change in this quarter gets 0 to 3 points for how hard it hits the group.'),
      P('Stapel', 'Stack', 'Elk projectplan telt alleen zijn eigen werk. De ploegleider draagt alles tegelijk.', 'Each project plan counts only its own work. The shift leader carries all of it at once.'),
      P('Grens', 'Limit', 'Wat de groep per kwartaal aankan, afgesproken met de fabriek. Daarboven is er veranderverzadiging.', 'What the group can take in a quarter, agreed with the factory. Above it there is change saturation.'),
    ],
    work: L('Een nieuw ERP-systeem en een nieuwe werkvergunning gaan door. Start je de nieuwe ploegoverdracht een kwartaal later, dan is de stapel nu 3 + 2 = 5. Dat is precies de grens.', 'A new ERP system and a new work permit go ahead. If you start the new shift handover a quarter later, the stack is now 3 + 2 = 5. That is exactly the limit.'),
  },

  'pm.portfolio.prioritise.saynot': {
    shape: 'capline',
    name: L('De capaciteitsstreep', 'The capacity line'),
    own: true,
    alt: L('Vijf projecten van 6 tot 1 duizend euro per dag. Na A, B en C zijn 200 dagen op; D en E staan onder de streep en wachten.', 'Five projects from 6 down to 1 thousand euros a day. After A, B and C the 200 days are used; D and E are below the line and wait.'),
    draw: {
      items: [{ name: 'A', value: 360, days: 60 }, { name: 'B', value: 320, days: 80 }, { name: 'C', value: 180, days: 60 }, { name: 'D', value: 80, days: 40 }, { name: 'E', value: 30, days: 30 }],
      capacity: 200, total: L('totaal', 'total'), perDay: L('per dag', 'a day'), days: L('dagen', 'days'),
      line: L('capaciteitsstreep', 'capacity line'), waits: L('wachtlijst', 'waiting list'),
    },
    parts: [
      P('Per dag', 'A day', 'Wat een project per jaar oplevert, gedeeld door de dagen die het van de schaarse mensen vraagt.', 'What a project brings in a year, divided by the days it asks of the scarce people.'),
      P('Totaal', 'Total', 'Tel de dagen van boven naar beneden op, project voor project.', 'Add up the days from the top down, project by project.'),
      P('Capaciteitsstreep', 'Capacity line', 'Die staat waar de dagen op zijn. Alles eronder wacht, ook als het geld oplevert.', 'It stands where the days run out. Everything below waits, even if it earns money.'),
      P('Wachtlijst', 'Waiting list', 'Houd zichtbaar wat onder de streep staat, zodat “niet nu” niet ongemerkt “nooit” wordt.', 'Keep what is below the line visible, so that “not now” does not quietly become “never”.'),
    ],
    work: L('Twee engineers hebben elk 100 projectdagen. A, B en C gebruiken samen precies die 200. D levert ook geld op, maar past er niet meer bij.', 'Two engineers have 100 project days each. A, B and C together use exactly those 200. D earns money too, but no longer fits.'),
  },

  'pm.portfolio.capacity.availability': {
    shape: 'capmatrix',
    name: L('Capaciteitsmatrix', 'Capacity matrix'),
    own: true,
    alt: L('Een tabel met drie mensen en drie projecten. De rijen van de procesengineer (15 gevraagd, 8 vrij) en de planner (9 om 5) zijn rood.', 'A table of three people and three projects. The rows of the process engineer (15 asked, 8 free) and the planner (9 against 5) are red.'),
    draw: {
      note: L('dagen per maand', 'days a month'), projects: ['P1', 'P2', 'P3'],
      people: [
        { name: L('procesengineer', 'process engineer'), days: [5, 4, 6], free: 8 },
        { name: L('planner', 'planner'), days: [4, 0, 5], free: 5 },
        { name: L('data-analist', 'data analyst'), days: [2, 0, 2], free: 6 },
      ],
      asked: L('samen', 'total'), free: L('vrij', 'free'), conflict: L('capaciteitsconflict', 'resource conflict'),
    },
    parts: [
      P('P1 tot P3', 'P1 to P3', 'De projecten. In elk vakje staan de dagen per maand die het project vraagt.', 'The projects. Each cell holds the days a month the project asks for.'),
      P('Samen', 'Total', 'Alle dagen die de projecten samen van deze persoon vragen.', 'All the days that the projects together ask of this person.'),
      P('Vrij', 'Free', 'De dagen die deze persoon per maand echt voor projecten heeft, naast het gewone werk.', 'The days a month this person really has for projects, next to the normal work.'),
      P('Rode rij', 'Red row', 'Hier is meer beloofd dan er is: een capaciteitsconflict. Alle projecten in die rij kunnen vertragen.', 'More is promised here than there is: a resource conflict. Every project in that row may slip.'),
    ],
    work: L('De procesengineer moet 15 dagen per maand leveren en heeft er 8. De data-analist houdt juist 2 dagen over, maar kan dat werk niet overnemen. In een totaal per afdeling zie je dat niet.', 'The process engineer must deliver 15 days a month and has 8. The data analyst has 2 days left, but cannot take over that work. A total for the department does not show this.'),
  },

  'pm.portfolio.costofdelay.cod': {
    shape: 'leak',
    name: L('Kosten van vertraging', 'Cost of delay'),
    // "Cost of Delay is described by Don Reinertsen as being the one thing to quantify": the page names his 2009 book.
    source: 'https://en.wikipedia.org/wiki/Cost_of_delay',
    by: L('Bekend gemaakt door Don Reinertsen, onder meer in zijn boek van 2009', 'Made well known by Don Reinertsen, among others in his 2009 book'),
    alt: L('Zes maanden. De vier maanden voor de go-live gaat elk 15 duizend euro verloren, samen 60 duizend. Daarna komt het elke maand binnen.', 'Six months. In each of the four months before go-live 15 thousand euros is lost, 60 thousand in all. After that it comes in monthly.'),
    draw: {
      monthly: 15, wait: 4, months: 6, month: L('maand', 'month'), notLive: L('niet live', 'not live'), live: L('live', 'live'),
      lost: L('verloren', 'lost'),
    },
    parts: [
      P('Niet live', 'Not live', 'Zolang het project niet af is, gaat elke maand de besparing verloren die het gaat opleveren.', 'While the project is not finished, the saving it will bring is lost every month.'),
      P('Live', 'Live', 'Vanaf de go-live komt de besparing binnen. De gemiste maanden krijg je niet terug.', 'From go-live the saving comes in. You do not get the missed months back.'),
      P('Kosten van vertraging', 'Cost of delay', 'Wat één maand wachten kost, hier € 15k. Daarmee krijgt “later” een prijs.', 'What one month of waiting costs, here €15k. It puts a price on “later”.'),
    ],
    work: L('Een nieuwe transportband gaat € 15k per maand besparen. Door vier maanden wachten op een besluit is al € 60k weg.', 'A new conveyor will save €15k a month. Waiting four months for a decision has already cost €60k.'),
  },

  'pm.portfolio.balance.zombies': {
    shape: 'buckets',
    name: L('Strategische potjes', 'Strategic buckets'),
    // Cooper and Edgett on Stage-Gate's site: management splits the money in advance into buckets and ranks within each.
    source: 'https://www.stage-gate.com/blog/portfolio-management-fundamental-for-new-product-success/',
    by: L('Naar Robert Cooper, voor nieuwe producten. Hier toegepast op investeringen in een fabriek.', 'After Robert Cooper, for new products. Applied here to investments in a factory.'),
    alt: L('Van € 4 miljoen gaat eerst € 1 miljoen verplicht werk af. De rest van € 3 miljoen gaat in drie potjes: 50%, 30% en 20%.', 'From €4 million, €1 million of mandatory work comes off first. The remaining €3 million goes into three buckets: 50%, 30% and 20%.'),
    draw: {
      total: 4, fixed: 1, mandatory: L('verplicht', 'mandatory'), rest: L('te verdelen', 'to split'),
      parts: [{ name: L('draaien', 'run'), pct: 50 }, { name: L('verbeteren', 'improve'), pct: 30 }, { name: L('groeien', 'grow'), pct: 20 }],
    },
    parts: [
      P('Verplicht', 'Mandatory', 'Werk dat moet van de wet, de veiligheid of een vergunning. Dat gaat er eerst af.', 'Work that the law, safety or a permit requires. It comes off first.'),
      P('Potjes', 'Buckets', 'Wat te verdelen is, gaat vooraf naar soorten werk. Een project strijdt alleen binnen zijn eigen potje.', 'What is left to split goes to kinds of work in advance. Projects only compete inside their bucket.'),
      P('Draaien, verbeteren, groeien', 'Run, improve, grow', 'Draaien is vervangen en onderhouden, verbeteren is kosten en kwaliteit, groeien is nieuwe producten en markten.', 'Run is replacing and maintaining, improve is cost and quality, grow is new products and markets.'),
    ],
    work: L('Tien kleine vervangingen winnen met hun zekere opbrengst elke ranglijst. Toch blijft er € 0,6 miljoen voor groeien, want zij horen in het potje draaien.', 'Ten small replacements win every ranking with their sure returns. Still €0.6 million stays for growth, because they belong in the run bucket.'),
  },

  'pm.portfolio.gates.authority': {
    shape: 'stagegates',
    name: L('Stage gate: vier uitgangen', 'Stage gate: four ways out'),
    // Cooper's term, first in print in 1988, for "a new product project from idea to launch"; outcomes Go, Kill, Hold, Recycle.
    // The page does not name capital projects: the five gates here are the lesson's.
    source: 'https://www.stage-gate.com/blog/the-stage-gate-model-an-overview/',
    by: L('Naar Stage-Gate van Robert Cooper (1988), bedacht voor nieuwe producten. Hier toegepast op investeringen in een fabriek.', 'After Stage-Gate by Robert Cooper (1988), made for new products. Applied here to investments in a factory.'),
    alt: L('Vijf gates onder elkaar. Bij businesscase en goedkeuring vier uitgangen: go omlaag, kill en hold opzij, recycle terug de fase ervoor in.', 'Five gates from top to bottom. At business case and approval four ways out: go downwards, kill and hold sideways, recycle back a phase.'),
    draw: {
      gates: [L('idee', 'idea'), L('haalbaarheid', 'feasibility'), L('businesscase en goedkeuring', 'business case and approval'), L('uitvoering', 'execution'), L('review na de opstart', 'review after start-up')],
      at: 2, phase: L('fase', 'phase'), go: L('go', 'go'), kill: L('kill', 'kill'), hold: L('hold', 'hold'), recycle: L('recycle', 'recycle'),
    },
    parts: [
      P('Gate', 'Gate', 'Een vast beslismoment: gaan er geld en mensen naar de volgende fase?', 'A fixed decision moment: do money and people go to the next phase?'),
      P('Go en kill', 'Go and kill', 'Bij go krijgt de volgende fase geld en mensen. Bij kill stopt het project hier.', 'With go, the next phase gets money and people. With kill, the project stops here.'),
      P('Hold', 'Hold', 'Het project is goed, maar geld of mensen zijn er nu niet. Het wacht.', 'The project is good, but the money or the people are not there now. It waits.'),
      P('Recycle', 'Recycle', 'Er ontbreekt iets: het team doet een deel van de fase over en komt terug.', 'Something is missing: the team redoes part of the phase and comes back.'),
    ],
    work: L('Het plan voor een nieuwe oven rekent met een gasaansluiting die niet kan. Het team moet dat stuk opnieuw uitzoeken: bij de gate is dat recycle.', 'The plan for a new oven assumes a gas connection that is not possible. The team must work that part out again: at the gate that is recycle.'),
  },

  'pm.portfolio.boardroom.prewire': {
    shape: 'boardpage',
    name: L('Directiestuk op één A4', 'A board paper on one page'),
    own: true,
    alt: L('Een A4 met bovenaan in kleur het gevraagde besluit, daaronder waarom nu, drie opties, het advies en de gevolgen van niet beslissen. Erachter een bijlage.', 'A page with the decision asked for in colour at the top, then why now, three options, the advice and the effect of not deciding. An appendix behind it.'),
    draw: {
      appendix: L('bijlage', 'appendix'), decision: L('het besluit dat je nodig hebt', 'the decision you need'),
      why: L('waarom nu', 'why now'), choices: L('twee of drie opties', 'two or three options'),
      recommend: L('jouw advies', 'your recommendation'), nothing: L('als ze niet beslissen', 'if they do not decide'),
    },
    parts: [
      P('Het besluit', 'The decision', 'Antwoord eerst: de vraag aan de directie staat bovenaan, uitleg volgt. Dat is het piramideprincipe van Barbara Minto.', 'Answer first: your question to the board, then the explanation. That is Barbara Minto’s pyramid principle.'),
      P('Opties', 'Options', 'Bij elke optie staan kosten, baten en risico, zodat de directie echt kiest.', 'Each option shows cost, benefit and risk, so that the board really chooses.'),
      P('Als ze niet beslissen', 'If they do not decide', 'Niets doen is ook een keuze. Schrijf op wat er dan gebeurt en wat dat kost.', 'Doing nothing is a choice too. Write down what happens then and what it costs.'),
      P('Bijlage', 'Appendix', 'Alle details staan hier, voor wie ernaar vraagt.', 'All the detail sits here, for whoever asks for it.'),
    ],
    work: L('Bovenaan: “Keur € 40k goed voor scanners op lijn 2.” Wie alleen die regel leest, weet al wat je van hem vraagt.', 'At the top: “Approve €40k for scanners on line 2.” Someone who reads only that line already knows what you are asking.'),
  },

  'pm.portfolio.benefitsmap.phases': {
    shape: 'stairs',
    name: L('Batenkaart', 'Benefits map'),
    // Peppard, Ward and Daniel, MIS Quarterly Executive, 2007: the Benefits Dependency Network.
    source: 'https://aisel.aisnet.org/misqe/vol6/iss1/3/',
    by: L('Naar het benefits dependency network van Ward, Daniel en Peppard, met het doel rechts', 'After the benefits dependency network of Ward, Daniel and Peppard, with the goal on the right'),
    alt: L('Een trap van vier treden. Bovenaan het doel, daaronder de baat, dan de bedrijfsverandering, onderaan het middel. Een pijl wijst omlaag.', 'A staircase of four steps. The goal on top, below it the benefit, then the business change, at the bottom the enabler. An arrow points down.'),
    draw: {
      note: L('begin hier', 'start here'),
      // from the bottom up
      steps: [
        { label: L('middel (enabler)', 'enabler'), sub: L('app met checklist', 'checklist app') },
        { label: L('bedrijfsverandering', 'business change'), sub: L('klussen een week vooraf checken', 'check jobs a week ahead') },
        { label: L('baat', 'benefit'), sub: L('minder klussen afgezegd', 'fewer jobs cancelled') },
        { on: true, label: L('doel', 'goal'), sub: L('betrouwbare planning', 'reliable planning') },
      ],
    },
    parts: [
      P('Doel', 'Goal', 'Waarom je het doet: betrouwbare planning. Begin hier en bouw omlaag.', 'Why you do it: reliable planning. Start here and build down.'),
      P('Baat', 'Benefit', 'De meetbare winst waaraan je ziet dat je er komt, hier: minder klussen afgezegd.', 'The measurable gain that shows you are getting there, here: fewer jobs cancelled.'),
      P('Bedrijfsverandering', 'Business change', 'Wat mensen anders doen: klussen een week vooraf checken.', 'What people do differently: check jobs a week ahead.'),
      P('Middel (enabler)', 'Enabler', 'Wat een project oplevert, hier een app met checklist.', 'What a project delivers, here a checklist app.'),
    ],
    work: L('De app staat op elke telefoon, maar niemand checkt zijn klussen een week vooraf. Dan ontbreekt de tweede tree en worden er evenveel klussen afgezegd als eerst.', 'The app is on every phone, but nobody checks the jobs a week ahead. Then the second step is missing, and just as many jobs are cancelled as before.'),
  },

  'pm.portfolio.realism.iron': {
    shape: 'dots',
    name: L('De ijzeren wet van projecten', 'The iron law of projects'),
    // "more than 16,000 big projects ... only 8.5 percent are on-budget and on-time ... only 0.5 percent ... promised benefits".
    source: 'https://www.independent.org/tir/2023-fall/how-big-things-get-done/',
    by: L('Bent Flyvbjerg; cijfers uit How Big Things Get Done, met Dan Gardner, 2023', 'Bent Flyvbjerg; figures from How Big Things Get Done, with Dan Gardner, 2023'),
    alt: L('Twee velden van 200 stippen. Links zijn er 17 gekleurd: binnen budget en planning. Rechts 1: ook met de beloofde baten.', 'Two fields of 200 dots. On the left 17 are coloured: within budget and schedule. On the right 1: with the promised benefits too.'),
    draw: {
      total: 200,
      groups: [
        { on: 17, label: L('budget en planning', 'budget and schedule'), count: L('17 van de 200', '17 of 200') },
        { on: 1, label: L('én de baten', 'benefits too'), count: L('1 van de 200', '1 of 200') },
      ],
      note: L('200 stippen zijn alle projecten', '200 dots are all projects'),
    },
    parts: [
      P('De stippen', 'The dots', 'De 200 stippen zijn alle projecten in Flyvbjergs database, zo’n 80 grote projecten per stip.', 'The 200 dots are all projects in Flyvbjerg’s database, about 80 big projects a dot.'),
      P('Budget en planning', 'Budget and schedule', 'Zo’n 8,5% bleef binnen budget en planning: 17 van de 200.', 'Some 8.5% stayed within budget and schedule: 17 of 200.'),
      P('Ook de baten', 'Benefits too', 'Zo’n 0,5% haalde budget, planning én de baten: 1 van de 200.', 'Some 0.5% made budget, schedule and benefits too: 1 of 200.'),
      P('IJzeren wet', 'Iron law', 'Flyvbjergs naam hiervoor: over budget, over tijd en onder de baten, keer op keer.', 'Flyvbjerg’s name for this: over budget, over time and under benefits, again and again.'),
    ],
    work: L('Een voorstel belooft een verpakkingshal op tijd, binnen budget en met alle besparingen. Dat is de ene stip rechts. Wat maakt dit project zo anders dan de andere 199?', 'A proposal promises a packing hall on time, on budget and with every saving. That is the one dot on the right. What makes this project so different from the other 199?'),
  },
};

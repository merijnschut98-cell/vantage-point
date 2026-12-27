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
      goal: L('geplande klussen', 'planned jobs'), from: 14, to: 8,
      programme: L('programma', 'programme'),
      projects: [L('gereedheidscheck', 'readiness check'), L('materiaalpakketten', 'materials kits'), L('planningstool', 'planning tool')],
      seam: L('naad', 'seam'),
      outside: L('niet nodig voor dit doel', 'not needed for this goal'),
    },
    parts: [
      P('Programma', 'Programme', 'De projecten die je samen stuurt, omdat ze alleen samen minder afgezegde klussen opleveren.', 'The projects you steer together, because only together do they get fewer jobs cancelled.'),
      P('Naad', 'Seam', 'Wat het ene project van het andere nodig heeft. Geen enkel projectplan dekt dat.', 'What one project needs from another. No single project plan covers it.'),
      P('Portfolio', 'Portfolio', 'De hele projectenlijst. Daar blijft staan wat niet nodig voor dit doel is.', 'The whole list of projects. What is not needed for this goal stays there.'),
    ],
    work: L('De gereedheidscheck leest materiaalgegevens die het team van de materiaalpakketten net verandert. In beide plannen klopt alles. Alleen wie op de naad let, ziet het.', 'The readiness check reads material data that the materials kits team is changing. Both plans look fine. Only someone watching the seam sees it.'),
  },

  'pm.portfolio.msp.benefits': {
    shape: 'landings',
    name: L('Tranches: tussendoor landen', 'Tranches: landing along the way'),
    // Tranches as defined periods that each reach a step change in capability and benefits: APM Body of Knowledge, 7th edition.
    source: 'https://www.apm.org.uk/media/qpyau3pc/apm-body-of-knowledge-7th-edition-for-supporting-2025-consultation.pdf',
    by: L('Uit programmamanagement, onder meer MSP', 'From programme management, among others MSP'),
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
      P('Bouwen', 'Building', 'Zolang een tranche wordt gebouwd, kost hij geld en levert hij nog niets op.', 'While a tranche is being built, it costs money and brings in nothing yet.'),
      P('In gebruik', 'In use', 'Vanaf de livegang werkt de business ermee. Die baten lopen door tijdens het volgende blok.', 'From go-live the business works with it. Those benefits keep coming during the next block.'),
      P('Review', 'Review', 'Aan het eind van elke tranche beslist de raad of het programma doorgaat.', 'At the end of each tranche the board decides whether the programme goes on.'),
    ],
    work: L('Stopt de raad in maand 16, dan houdt fabriek A de eerste twee tranches en werkt ermee. Alleen de andere twee fabrieken krijgen niets.', 'If the board stops in month 16, factory A keeps the first two tranches and works with them. Only the other two factories get nothing.'),
  },

  'pm.portfolio.dependencies.merge': {
    shape: 'merge',
    name: L('Samenkomende paden', 'Converging paths'),
    own: true,
    alt: L('Drie paden met 90%, 90% en 80% kans komen samen in de go-live. Alle drie op tijd: 0,9 × 0,9 × 0,8, dat is 65%.', 'Three paths with a 90%, 90% and 80% chance meet at go-live. All three on time: 0.9 × 0.9 × 0.8, which is 65%.'),
    draw: {
      paths: [{ name: L('software', 'software'), chance: 90 }, { name: L('training', 'training'), chance: 90 }, { name: L('stamgegevens', 'master data'), chance: 80 }],
      milestone: L('go-live', 'go-live'),
      all: L('alle drie op tijd', 'all three on time'),
    },
    parts: [
      P('Pad', 'Path', 'Een rij werk naar dezelfde mijlpaal. Het percentage is de kans dat dat pad op tijd is.', 'A line of work towards the same milestone. The percentage is the chance it is on time.'),
      P('Mijlpaal', 'Milestone', 'Alleen alle drie op tijd is goed genoeg. Een vroeg pad maakt niets goed.', 'Only all three on time is good enough. An early path makes up for nothing.'),
      P('Vermenigvuldigen', 'Multiply', 'Zo reken je het samenloopeffect uit. De uitkomst ligt onder het zwakste pad.', 'This is how you work out merge bias. The result is lower than the weakest path.'),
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
      P('Punten', 'Points', 'Elke verandering krijgt 0 tot 3 punten voor hoe hard die deze groep raakt.', 'Each change gets 0 to 3 points for how hard it hits this group.'),
      P('Stapel', 'Stack', 'Elk projectplan telt alleen zijn eigen werk. De ploegleider draagt alles tegelijk.', 'Each project plan counts only its own work. The shift leader carries all of it at once.'),
      P('Grens', 'Limit', 'Die spreek je met de fabriek af. Alles daarboven kan de groep niet opnemen.', 'You agree it with the factory. The group cannot absorb anything above it.'),
    ],
    work: L('Nieuw ERP-systeem en nieuwe werkvergunning blijven staan. Start de nieuwe ploegoverdracht een kwartaal later, dan is de stapel 3 + 2 = 5.', 'The new ERP system and new work permit stay. Start the new shift handover one quarter later, and the stack is 3 + 2 = 5.'),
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
      P('Per dag', 'A day', 'Wat een project per jaar oplevert, gedeeld door de dagen van de schaarse mensen.', 'What a project brings a year, divided by the days of the scarce people.'),
      P('Totaal', 'Total', 'Tel de dagen van boven naar beneden op, project voor project.', 'Add up the days from the top down, project by project.'),
      P('Capaciteitsstreep', 'Capacity line', 'Die staat waar de dagen op zijn. Alles eronder wacht, ook als het geld oplevert.', 'It stands where the days run out. Everything below waits, even if it earns money.'),
      P('Wachtlijst', 'Waiting list', 'Houd zichtbaar wat onder de streep staat, zodat wachten niet ongemerkt nooit wordt.', 'Keep what is below the line visible, so that waiting does not quietly become never.'),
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
      P('Samen', 'Total', 'Alle gevraagde dagen van één persoon bij elkaar.', 'All the days asked of one person, added up.'),
      P('Vrij', 'Free', 'De dagen die deze persoon echt per maand voor projecten heeft.', 'The days this person really has for projects in a month.'),
      P('Rode rij', 'Red row', 'Er is meer beloofd dan er is: een capaciteitsconflict.', 'More has been promised than there is: a resource conflict.'),
    ],
    work: L('Over de hele afdeling lijken er genoeg uren. Per naam zie je dat de procesengineer 15 dagen moet leveren en er 8 heeft.', 'Across the whole department there seem to be enough hours. By name you see the process engineer must deliver 15 days and has 8.'),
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
      P('Niet live', 'Not live', 'Zolang het niet werkt, is elke maand besparing verloren.', 'While it is not working, you miss the saving every month.'),
      P('Live', 'Live', 'Vanaf de go-live komt de besparing binnen. De gemiste maanden krijg je niet terug.', 'From go-live the saving comes in. You do not get the missed months back.'),
      P('Kosten van vertraging', 'Cost of delay', 'Het bedrag dat één periode wachten kost. Daarmee krijgt ‘later’ een prijs.', 'The amount one period of waiting costs. It puts a price on “later”.'),
    ],
    work: L('Een nieuwe transportband gaat € 15k per maand besparen. Door vier maanden wachten op een besluit is al € 60k weg.', 'A new conveyor will save €15k a month. Waiting four months for a decision has already cost €60k.'),
  },

  'pm.portfolio.balance.zombies': {
    shape: 'buckets',
    name: L('Strategische potjes', 'Strategic buckets'),
    // Cooper and Edgett on Stage-Gate's site: management splits the money in advance into buckets and ranks within each.
    source: 'https://www.stage-gate.com/blog/portfolio-management-fundamental-for-new-product-success/',
    by: L('Robert Cooper en collega’s, voor de ontwikkeling van nieuwe producten', 'Robert Cooper and colleagues, for new product development'),
    alt: L('Van € 4 miljoen gaat eerst € 1 miljoen verplicht werk af. De rest van € 3 miljoen gaat in drie potjes: 50%, 30% en 20%.', 'From €4 million, €1 million of mandatory work comes off first. The remaining €3 million goes into three buckets: 50%, 30% and 20%.'),
    draw: {
      total: 4, fixed: 1, mandatory: L('verplicht', 'mandatory'), rest: L('te verdelen', 'to split'),
      parts: [{ name: L('draaien', 'run'), pct: 50 }, { name: L('verbeteren', 'improve'), pct: 30 }, { name: L('groeien', 'grow'), pct: 20 }],
    },
    parts: [
      P('Verplicht', 'Mandatory', 'Werk dat de wet of de veiligheid eist. Dat gaat er eerst af.', 'Work that the law or safety requires. It comes off first.'),
      P('Potjes', 'Buckets', 'Wat te verdelen is, gaat vooraf naar soorten werk, nog vóór je projecten vergelijkt.', 'What is left to split goes to kinds of work in advance, before you compare projects.'),
      P('Binnen het potje', 'Inside a bucket', 'Een project concurreert alleen met projecten in hetzelfde potje.', 'A project only competes with projects in the same bucket.'),
    ],
    work: L('Voor groei blijft € 0,6 miljoen staan, hoe aantrekkelijk tien kleine vervangingen ook lijken. Zonder potje hadden die het geld opgegeten.', 'For growth, €0.6 million stays put, however attractive ten small replacements look. Without a bucket they would have eaten the money.'),
  },

  'pm.portfolio.gates.authority': {
    shape: 'stagegates',
    name: L('Stage gate: vier uitgangen', 'Stage gate: four ways out'),
    // "Dr. Robert G. Cooper ... first printed Stage-Gate in 1988"; "typical outcomes are Go, Kill, Hold, or Recycle".
    source: 'https://www.stage-gate.com/blog/the-stage-gate-model-an-overview/',
    by: L('Stage-Gate van Robert Cooper, sinds 1988, bedacht voor productontwikkeling', 'Stage-Gate by Robert Cooper, since 1988, made for product development'),
    alt: L('Vijf gates onder elkaar. Bij businesscase en goedkeuring vier uitgangen: go omlaag, kill en hold opzij, recycle terug de fase ervoor in.', 'Five gates from top to bottom. At business case and approval four ways out: go downwards, kill and hold sideways, recycle back a phase.'),
    draw: {
      gates: [L('idee', 'idea'), L('haalbaarheid', 'feasibility'), L('businesscase en goedkeuring', 'business case and approval'), L('uitvoering', 'execution'), L('review na de opstart', 'review after start-up')],
      at: 2, phase: L('fase', 'phase'), go: L('go', 'go'), kill: L('kill', 'kill'), hold: L('hold', 'hold'), recycle: L('recycle', 'recycle'),
    },
    parts: [
      P('Gate', 'Gate', 'Een vast beslismoment: gaan er geld en mensen naar de volgende fase?', 'A fixed decision moment: do money and people go to the next phase?'),
      P('Go en kill', 'Go and kill', 'Go betaalt de volgende fase. Kill stopt het project.', 'Go funds the next phase. Kill stops the project.'),
      P('Hold', 'Hold', 'Het project is goed, maar nu is er geen geld of geen mensen.', 'The project is good, but there is no money or people now.'),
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
      why: L('waarom nu', 'why now'), options: L('twee of drie opties', 'two or three options'),
      recommend: L('jouw advies', 'your recommendation'), nothing: L('als ze niet beslissen', 'if they do not decide'),
    },
    parts: [
      P('Antwoord eerst', 'Answer first', 'Het piramideprincipe van Barbara Minto: eerst de conclusie, dan argumenten en bewijs.', 'Barbara Minto’s pyramid principle: the conclusion first, then arguments and evidence.'),
      P('Opties', 'Options', 'Bij elke optie staan kosten, baten en risico, zodat de directie echt kiest.', 'Each option shows cost, benefit and risk, so that the board really chooses.'),
      P('Bijlage', 'Appendix', 'Alle details staan hier, voor wie ernaar vraagt.', 'All the detail sits here, for whoever asks for it.'),
    ],
    work: L('Bovenaan: ‘Keur € 40k goed voor scanners op lijn 2.’ Wie alleen die regel leest, weet al wat je van hem vraagt.', 'At the top: “Approve €40k for scanners on line 2.” Someone who reads only that line already knows what you are asking.'),
  },

  'pm.portfolio.benefitsmap.phases': {
    shape: 'benefitchain',
    name: L('Batenkaart', 'Benefits map'),
    // Peppard, Ward and Daniel, MIS Quarterly Executive, 2007: the Benefits Dependency Network.
    source: 'https://aisel.aisnet.org/misqe/vol6/iss1/3/',
    by: L('Benefits dependency network uit Cranfield: John Ward, Elizabeth Daniel en collega’s', 'Benefits dependency network from Cranfield: John Ward, Elizabeth Daniel and colleagues'),
    alt: L('Vier blokken als een trap: rechtsboven het doel, dan de baat, de bedrijfsverandering en linksonder het middel. Pijlen wijzen omhoog naar het doel.', 'Four blocks like a staircase: the goal top right, then benefit, business change and enabler bottom left. Arrows point up towards the goal.'),
    draw: {
      layers: [
        { kind: L('doel', 'goal'), what: L('betrouwbare planning', 'reliable planning') },
        { kind: L('baat', 'benefit'), what: L('minder klussen afgezegd', 'fewer jobs cancelled') },
        { kind: L('bedrijfsverandering', 'business change'), what: L('week vooraf checken', 'check jobs a week ahead') },
        { kind: L('middel (enabler)', 'enabler'), what: L('app met checklist', 'checklist app') },
      ],
      start: L('begin hier', 'start here'),
    },
    parts: [
      P('Doel', 'Goal', 'Waarom je het doet: betrouwbare planning. Begin hier met bouwen.', 'Why you do it: reliable planning. Start here when you build.'),
      P('Baat', 'Benefit', 'De meetbare winst, hier: minder klussen afgezegd.', 'The measurable gain, here: fewer jobs cancelled.'),
      P('Bedrijfsverandering', 'Business change', 'Wat mensen anders doen: elke klus een week vooraf checken.', 'What people do differently: they check jobs a week ahead.'),
      P('Middel (enabler)', 'Enabler', 'Wat een project oplevert, hier een app met checklist.', 'What a project delivers, here a checklist app.'),
    ],
    work: L('De app staat op de telefoon van elke planner. Gebruikt niemand hem een week vooraf, dan breekt de ketting en worden er evenveel klussen afgezegd.', 'The app is on every planner’s phone. If nobody uses it a week ahead, the chain breaks and just as many jobs are cancelled.'),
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
      note: L('200 stippen staan voor alle projecten', '200 dots stand for all projects'),
    },
    parts: [
      P('Alle projecten', 'All projects', 'De database telt zo’n 16.000 projecten. 200 stippen staan voor alle projecten.', 'The database holds some 16,000 projects. 200 dots stand for all projects.'),
      P('Budget en planning', 'Budget and schedule', 'Zo’n 8,5% bleef binnen budget en planning: 17 van de 200.', 'Some 8.5% stayed within budget and schedule: 17 of 200.'),
      P('Ook de baten', 'Benefits too', 'Zo’n 0,5% haalde budget, planning én de baten: 1 van de 200.', 'Some 0.5% made budget, schedule and benefits too: 1 of 200.'),
      P('IJzeren wet', 'Iron law', 'Over budget, over tijd en onder de baten, keer op keer.', 'Over budget, over time and under benefits, again and again.'),
    ],
    work: L('Belooft een voorstel een nieuwe verpakkingshal op tijd, binnen budget en met alle besparingen, vraag dan hoe vergelijkbare projecten het echt deden.', 'If a proposal promises a new packing hall on time, on budget and with every saving, ask how comparable projects actually turned out.'),
  },
};

// Model cards of pm.itproject (leading IT projects): the picture that belongs to a model a lesson explains
// (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'pm.itproject.mvp.term': {
    shape: 'bins',
    name: L('MoSCoW: vier bakken', 'MoSCoW: four bins'),
    // Dai Clegg, 1994: https://en.wikipedia.org/wiki/MoSCoW_method ; the 60% and 20%:
    // https://www.agilebusiness.org/dsdm-project-framework/moscow-prioritisation.html
    source: 'https://en.wikipedia.org/wiki/MoSCoW_method',
    by: L('Dai Clegg, 1994. De vuistregels van 60% en 20% komen uit DSDM', 'Dai Clegg, 1994. The rules of thumb of 60% and 20% come from DSDM'),
    alt: L('Een blok van 100% inspanning met Must van 60%, Should van 20% en Could van 20%. Won’t have staat los eronder.', 'A block of 100% effort with Must at 60%, Should at 20% and Could at 20%. Won’t have stands apart below it.'),
    draw: {
      must: 60, could: 20,
      names: [L('Must have', 'Must have'), L('Should have', 'Should have'), L('Could have', 'Could have'), L('Won’t have this time', 'Won’t have this time')],
      most: L('niet meer dan', 'no more than'), about: L('zo’n', 'around'), rest: L('een tijdelijke omweg kan', 'a workaround is possible'), reserve: L('je reserve', 'your reserve'), effort: L('van de inspanning', 'of the effort'),
    },
    parts: [
      P('Must have', 'Must have', 'Zonder deze wensen heeft starten geen zin. Ze vullen niet het hele blok: er blijft ruimte voor tegenvallers.', 'Without these wishes there is no point in starting. They do not fill the whole block: room remains for setbacks.'),
      P('Should have', 'Should have', 'Dit is belangrijk, maar een tijdje kan het ook anders.', 'This is important, but for a while you can do it another way.'),
      P('Could have', 'Could have', 'Dit is je reserve: het vervalt als eerste wanneer de tijd krap wordt.', 'This is your reserve: it is the first to go when time gets tight.'),
      P('Won’t have this time', 'Won’t have this time', 'Deze wensen kosten nu geen inspanning, maar je schrijft ze wel op.', 'These wishes cost no effort now, but you do write them down.'),
    ],
    work: L('Een kantine krijgt een roostersysteem. Zonder rooster kan niemand werken: een Must. Diensten ruilen kan een tijdje via een appgroep: een Should.', 'A canteen gets a roster system. Without a roster nobody can work: a Must. Swapping shifts can go through a chat group for a while: a Should.'),
  },

  'pm.itproject.mvp.whole': {
    shape: 'thinslice',
    name: L('MVP: dun maar compleet', 'MVP: thin but complete'),
    own: true,
    alt: L('Vijf stappen onder elkaar. Links loopt een dunne balk door alle vijf. Rechts is elke stap half gebouwd, met gaten ertussen.', 'Five steps from top to bottom. On the left a thin bar runs through all five. On the right every step is half built, with gaps between.'),
    draw: {
      steps: [L('order erin', 'order in'), L('produceren', 'produce'), L('etiketteren', 'label'), L('verzenden', 'ship'), L('factureren', 'invoice')],
      thin: L('Dun maar compleet', 'Thin but complete'), half: L('Helft van elke stap', 'Half of every step'),
      through: L('de order komt aan', 'the order gets through'), stuck: L('de order blijft steken', 'the order gets stuck'),
    },
    parts: [
      P('De vijf stappen', 'The five steps', 'Dit is het hele proces, van de order tot de factuur.', 'This is the whole process, from the order to the invoice.'),
      P('Dun maar compleet', 'Thin but complete', 'Elke stap doet alleen het nodigste en sluit aan op de volgende. Zo komt de order aan.', 'Every step does only what is needed and connects to the next. That is how the order gets through.'),
      P('Helft van elke stap', 'Half of every step', 'Hier is meer gebouwd, maar in elke stap zit een gat. De order blijft steken en niemand kan ermee werken.', 'More is built here, but every step has a hole. The order gets stuck and nobody can work with it.'),
    ],
    work: L('Een drukkerij zet eerst alleen visitekaartjes in het nieuwe systeem. Die gaan door alle vijf de stappen, tot en met de factuur. Flyers en posters komen later.', 'A print shop first puts only business cards in the new system. They go through all five steps, up to the invoice. Flyers and posters come later.'),
  },

  'pm.itproject.scopegov.reserve': {
    shape: 'irontwin',
    name: L('De ijzeren driehoek', 'The iron triangle'),
    // https://en.wikipedia.org/wiki/Project_management_triangle : origin unclear, in use since at least the 1950s;
    // Barnes drew one in 1969 with cost, time and quality.
    source: 'https://en.wikipedia.org/wiki/Project_management_triangle',
    by: L('De oorsprong is onduidelijk. Martin Barnes tekende er in 1969 een met tijd, geld en kwaliteit', 'The origin is unclear. Martin Barnes drew one in 1969 with time, cost and quality'),
    alt: L('Twee driehoeken. Traditioneel ligt de scope vast en bewegen tijd en geld. Bij DSDM liggen tijd en geld vast en beweegt de scope.', 'Two triangles. Traditionally the scope is fixed and time and money move. With DSDM time and money are fixed and the scope moves.'),
    draw: {
      corners: [L('tijd', 'time'), L('geld', 'money'), L('scope', 'scope')],
      views: [{ name: L('Traditioneel', 'Traditional'), fixed: [2] }, { name: L('DSDM', 'DSDM'), fixed: [0, 1] }],
      fixed: L('vast', 'fixed'), moves: L('beweegt', 'moves'),
    },
    parts: [
      P('Drie hoeken', 'Three corners', 'Scope is wat je oplevert. Leg je alle drie de hoeken vast, dan kun je geen tegenvaller opvangen.', 'Scope is what you deliver. If you fix all three corners, you cannot absorb a setback.'),
      P('Traditioneel', 'Traditional', 'De scope ligt vast. Bij tegenslag wordt het project later klaar of duurder.', 'The scope is fixed. When things go wrong, the project finishes later or costs more.'),
      P('DSDM', 'DSDM', 'Deze agile methode draait het om. De datum en het budget liggen vast, en je levert minder op.', 'This agile method turns it round. The date and the budget are fixed, and you deliver less.'),
    ],
    work: L('De opening van een nieuwe kantine staat vast, het budget ook. Loopt de verbouwing uit, dan gaat de kantine open zonder koffiebar. Die komt later.', 'The opening of a new canteen is fixed, and so is the budget. If the refit runs late, the canteen opens without a coffee bar. That comes later.'),
  },

  'pm.itproject.selection.matrix': {
    shape: 'weigh',
    name: L('Gewogen scorematrix', 'Weighted scoring matrix'),
    own: true,
    alt: L('Een tabel met vier criteria, hun gewicht, een score en de punten. Eén leverancier komt uit op totaal 3,45.', 'A table with four criteria, their weight, a score and the points. One vendor ends at a total of 3.45.'),
    draw: {
      rows: [
        { name: L('functionele fit', 'functional fit'), weight: 35, score: 3 },
        { name: L('totale kosten', 'total cost'), weight: 25, score: 4 },
        { name: L('partner', 'partner'), weight: 20, score: 5 },
        { name: L('techniek en koppelingen', 'technology and interfaces'), weight: 20, score: 2 },
      ],
      weight: L('gewicht', 'weight'), score: L('score', 'score'), points: L('punten', 'points'), total: L('totaal', 'total'),
      first: L('vooraf', 'in advance'), then: L('per leverancier', 'per vendor'),
    },
    parts: [
      P('Gewicht', 'Weight', 'Dit zegt hoe zwaar een criterium telt. Samen zijn de gewichten 100%, en je spreekt ze vooraf af.', 'This says how much a criterion counts. Together the weights make 100%, and you agree them in advance.'),
      P('Score', 'Score', 'Elke leverancier krijgt per criterium een cijfer van 1 tot 5. Hier zie je de cijfers van één leverancier.', 'Each vendor gets a mark from 1 to 5 per criterion. Here you see the marks of one vendor.'),
      P('Punten', 'Points', 'Je vermenigvuldigt de score met het gewicht. Alle punten samen zijn het totaal van deze leverancier.', 'You multiply the score by the weight. All the points together are the total of this vendor.'),
    ],
    work: L('Functionele fit telt hier het zwaarst. Krijgt deze leverancier daar een 4 in plaats van een 3, dan stijgt het totaal van 3,45 naar 3,80.', 'Functional fit counts most here. If this vendor gets a 4 there instead of a 3, the total rises from 3.45 to 3.80.'),
  },

  'pm.itproject.selection.demo': {
    shape: 'sift',
    name: L('Van longlist naar keuze', 'From longlist to choice'),
    own: true,
    alt: L('Een zeef van boven naar beneden: negen namen op de longlist, na de RFI drie op de shortlist, na de RFP en de demo één keuze.', 'A sift from top to bottom: nine names on the longlist, three on the shortlist after the RFI, one choice after the RFP and the demo.'),
    draw: {
      long: 9, short: 3, longName: L('Longlist', 'Longlist'), rfi: L('korte vragenlijst', 'short questionnaire'),
      shortName: L('Shortlist', 'Shortlist'), rfp: L('voorstel, prijs en demo', 'proposal, price and demo'), choice: L('Keuze', 'Choice'), out: L('vallen af', 'drop out'),
    },
    parts: [
      P('Longlist', 'Longlist', 'Dit zijn alle namen uit je marktonderzoek, meestal acht tot tien.', 'These are all the names from your market research, usually eight to ten.'),
      P('RFI', 'RFI', 'Met een request for information stel je een paar korte vragen. Wie niet past, valt af.', 'With a request for information you ask a few short questions. Those who do not fit drop out.'),
      P('RFP', 'RFP', 'Met een request for proposal vraag je de shortlist om een voorstel en een prijs.', 'With a request for proposal you ask the shortlist for a proposal and a price.'),
      P('Demo', 'Demo', 'Daarna laten ze in een scripted demo jouw scenario’s zien. Dan volgt de keuze.', 'After that they show your scenarios in a scripted demo. Then comes the choice.'),
    ],
    work: L('Voor een nieuwe cateraar vind je negen bedrijven. Zes kunnen geen 200 lunches per dag leveren en vallen af. De andere drie sturen een voorstel en koken een proeflunch.', 'For a new caterer you find nine firms. Six cannot deliver 200 lunches a day and drop out. The other three send a proposal and cook a trial lunch.'),
  },

  'pm.itproject.tco.hours': {
    shape: 'iceberg',
    name: L('TCO: alle kosten over vijf jaar', 'TCO: all costs over five years'),
    // https://en.wikipedia.org/wiki/Total_cost_of_ownership : popularised by the Gartner Group in 1987, the idea is older. The iceberg is not Gartner’s.
    source: 'https://en.wikipedia.org/wiki/Total_cost_of_ownership',
    by: L('Het begrip werd bekend door Gartner, 1987. De ijsberg hoort daar niet bij', 'The term became known through Gartner, 1987. The iceberg is not part of it'),
    alt: L('Een ijsberg. Boven water het abonnement. Onder water de partner, je eigen uren en de kosten van vertrekken.', 'An iceberg. Above water the subscription. Under water the partner, your own hours and the cost of leaving.'),
    draw: {
      above: { label: L('Abonnement', 'Subscription'), note: L('of de licentie', 'or licence') },
      below: [
        { label: L('Implementatiepartner', 'Implementation partner'), note: L('en koppelingen', 'and interfaces') },
        { label: L('Eigen uren', 'Own hours'), note: L('en backfill', 'and backfill') },
        { label: L('Vertrekken', 'Leaving'), note: L('data meenemen', 'taking data out') },
      ],
      over: L('zichtbaar', 'visible'), under: L('minder zichtbaar', 'less visible'),
    },
    parts: [
      P('TCO', 'TCO', 'Total cost of ownership is alles wat een systeem je kost, meestal over vijf jaar geteld.', 'Total cost of ownership is everything a system costs you, usually counted over five years.'),
      P('Zichtbaar', 'Visible', 'Het abonnement of de licentie is de prijs van de software zelf. Daar kijkt iedereen naar.', 'The subscription or licence is the price of the software itself. That is what everybody looks at.'),
      P('Minder zichtbaar', 'Less visible', 'Je betaalt ook de partner die het inricht, vervanging voor je eigen mensen (backfill) en later het vertrek.', 'You also pay the partner who sets it up, cover for your own people (backfill) and later the leaving.'),
    ],
    work: L('Een roostersysteem kost €3.000 per jaar, dus €15.000 over vijf jaar. Met €8.000 voor het inrichten en €5.000 voor vervanging wordt het €28.000, bijna het dubbele.', 'A roster system costs €3,000 a year, so €15,000 over five years. With €8,000 for set-up and €5,000 for cover it becomes €28,000, almost double.'),
  },

  'pm.itproject.rollout.timing': {
    shape: 'golive',
    name: L('Big bang of gefaseerd', 'Big bang or phased'),
    own: true,
    alt: L('Drie vestigingen op een tijdlijn. Bij big bang schakelen ze op dezelfde dag om, gefaseerd na elkaar, met een tijdelijke koppeling.', 'Three sites on a time line. With big bang they switch on the same day, phased one after another, with a temporary link.'),
    draw: {
      big: 40, phased: [25, 50, 75], bigName: L('Big bang', 'Big bang'), phasedName: L('Gefaseerd', 'Phased'), pilot: L('pilot', 'pilot'),
      link: L('tijdelijke koppeling', 'temporary link'), old: L('oud systeem', 'old system'), fresh: L('nieuw systeem', 'new system'),
    },
    parts: [
      P('A, B en C', 'A, B and C', 'Dit zijn drie vestigingen. Waar de kleur verandert, gaat een vestiging over op het nieuwe systeem.', 'These are three sites. Where the colour changes, a site goes over to the new system.'),
      P('Big bang', 'Big bang', 'Alle vestigingen gaan op dezelfde dag over. Een fout raakt dan meteen het hele bedrijf.', 'All sites go over on the same day. A fault then hits the whole company at once.'),
      P('Gefaseerd', 'Phased', 'A gaat als pilot voor, en B en C leren ervan. Zolang verbindt een tijdelijke koppeling oud en nieuw.', 'A goes first as the pilot, and B and C learn. Meanwhile a temporary link connects old and new.'),
    ],
    work: L('Een bakker met drie winkels krijgt een nieuwe kassa. Winkel A begint in februari, B in maart en C in april. Hapert de kassa in A, dan verkopen B en C gewoon door.', 'A baker with three shops gets a new till. Shop A starts in February, B in March and C in April. If the till falters in A, B and C simply keep selling.'),
  },

  'pm.itproject.uat.keyusers': {
    shape: 'vee',
    name: L('Het V-model van testen', 'The V-model of testing'),
    // https://en.wikipedia.org/wiki/V-model : developed in Germany and the United States in the late 1980s. The page: no single definition exists. The three pairs are the lesson's levels;
    // the usual software V (https://en.wikipedia.org/wiki/V-model_(software_development)) has four, with unit and integration tests at the bottom.
    source: 'https://en.wikipedia.org/wiki/V-model',
    by: L('Ontstaan in Duitsland en de VS, eind jaren tachtig. Er zijn veel versies; deze drie paren volgen de les', 'Developed in Germany and the US, late 1980s. There are many versions; these three pairs follow the lesson'),
    alt: L('Een V. Links wat gevraagd is, van behoefte tot configuratie. Rechts op dezelfde hoogte de test ervan: UAT, ketentest en systeemtest.', 'A V. On the left what was asked, from need to configuration. On the right at the same height its test: UAT, chain test and system test.'),
    draw: {
      left: [L('wat de gebruiker nodig heeft', 'what the user needs'), L('het hele proces', 'the whole process'), L('de configuratie', 'the configuration')],
      right: [L('UAT', 'UAT'), L('ketentest', 'chain test'), L('systeemtest', 'system test')],
      build: L('inrichten', 'set up'), ask: L('gevraagd', 'asked'), check: L('getest', 'tested'),
    },
    parts: [
      P('Linkerkant', 'Left side', 'Van boven naar beneden wordt steeds preciezer opgeschreven wat er gevraagd is. Daarna wordt het systeem ingericht.', 'From top to bottom, what was asked is written down in more and more detail. Then the system is set up.'),
      P('Rechterkant', 'Right side', 'Van beneden naar boven test je steeds een groter geheel, tot de gebruikers er hun werk mee doen.', 'From bottom to top you test a bigger whole each time, until the users do their work with it.'),
      P('Stippellijn', 'Dotted line', 'Elke test hoort bij wat er op dezelfde hoogte gevraagd is. Daarmee vergelijk je de uitkomst.', 'Each test belongs to what was asked at the same height. That is what you compare the result with.'),
    ],
    work: L('Bij een roostersysteem test de partner eerst de instelling voor ruilen. Daarna kijk je of de uren bij de salarissen aankomen. Als laatste maken ploegleiders er een echt rooster mee.', 'With a roster system the partner first tests the setting for swapping. Then you check whether the hours reach payroll. Last, shift leaders make a real roster with it.'),
  },

  'pm.itproject.fitgap.custom': {
    shape: 'fitgap',
    name: L('Fit-gapanalyse', 'Fit-gap analysis'),
    own: true,
    alt: L('Boven de vier stappen van het pakket, onder de vier stappen van jouw proces. Stap 3 verschilt. Daaronder vier antwoorden.', 'Above, the four steps of the package; below, the four steps of your process. Step 3 differs. Below it, four answers.'),
    draw: {
      steps: 4, gap: 2, yours: L('jouw proces', 'your process'), standard: L('de standaard', 'the standard'), fit: L('fit', 'fit'), gapName: L('gap', 'gap'),
      ways: [L('proces aanpassen', 'change your process'), L('configuratie', 'configuration'), L('uitbreiding naast het systeem', 'extension next to the system'), L('maatwerk', 'customisation')],
    },
    parts: [
      P('Vergelijken', 'Comparing', 'Je legt jouw proces stap voor stap naast wat het pakket standaard doet.', 'You lay your process step by step beside what the package does as standard.'),
      P('Fit en gap', 'Fit and gap', 'Past een stap, dan is dat een fit. Past een stap niet, dan is dat een gat, in het Engels een gap.', 'If a step matches, that is a fit. If a step does not match, that is a gap.'),
      P('Vier antwoorden', 'Four answers', 'Je verandert je proces, gebruikt een instelling (configuratie), zet er iets naast of laat eigen code bouwen (maatwerk).', 'You change your process, use a setting (configuration), add something next to it or have your own code built (customisation).'),
    ],
    work: L('In stap 3 drukt een kantine bonnen in drie kleuren af, en de standaard heeft één kleur. Niemand gebruikt die kleuren nog. De kantine past haar proces aan en het gat is weg.', 'In step 3 a canteen prints receipts in three colours, and the standard has one colour. Nobody uses those colours any more. The canteen changes its process and the gap is gone.'),
  },

  'pm.itproject.cutover.clock': {
    shape: 'lastway',
    name: L('De laatste weg terug', 'The last way back'),
    own: true,
    alt: L('Een tijdlijn van vrijdagavond tot maandagochtend: freeze, point of no return op zondag 14:00, terugzetten 8 uur, eerste ploeg om 06:00.', 'A time line from Friday evening to Monday morning: freeze, point of no return on Sunday 14:00, restore 8 hours, first shift at 06:00.'),
    draw: {
      freeze: 20, ponr: 62, restore: 8, shift: 78,
      freezeName: L('freeze', 'freeze'), ponrName: L('point of no return', 'point of no return'), restoreName: L('terugzetten', 'restore'), shiftName: L('eerste ploeg', 'first shift'),
      days: [L('vr', 'Fri'), L('zo', 'Sun'), L('ma', 'Mon')], hours: L('uur', 'h'), back: L('terug kan nog', 'you can still go back'), spare: L('over', 'spare'),
    },
    parts: [
      P('Freeze', 'Freeze', 'Vanaf dit moment boekt niemand meer in het oude systeem, zodat de laatste gegevens over kunnen.', 'From this moment nobody books in the old system any more, so that the last data can move.'),
      P('Point of no return', 'Point of no return', 'Tot hier geldt: terug kan nog. Daarna los je problemen op in het nieuwe systeem.', 'Up to here you can still go back. After it you solve problems in the new system.'),
      P('Terugzetten', 'Restore', 'Het oude systeem weer klaarzetten kost ook uren. Die tel je terug vanaf de eerste ploeg, met ruimte over.', 'Getting the old system ready again takes hours too. You count them back from the first shift, with room to spare.'),
    ],
    work: L('Hier beslist de sponsor uiterlijk zondag om 14:00. Wil hij terug, dan staat het oude systeem om 22:00 weer klaar. Dan is er nog 8 uur over tot de eerste ploeg.', 'Here the sponsor decides by Sunday 14:00 at the latest. If he wants to go back, the old system is ready again at 22:00. That leaves 8 h until the first shift.'),
  },
};

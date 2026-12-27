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
      most: L('niet meer dan', 'no more than'), about: L('zo’n', 'around'), rest: L('tijdelijke omweg kan', 'a workaround is possible'), reserve: L('je reserve', 'your reserve'), effort: L('van de inspanning', 'of the effort'),
    },
    parts: [
      P('Het blok', 'The block', 'Het hele blok is de inspanning die je team heeft, niet het aantal wensen.', 'The whole block is the effort your team has, not the number of wishes.'),
      P('Must have', 'Must have', 'De Musts vullen dus niet het hele blok. Er blijft ruimte voor tegenvallers.', 'So the Musts do not fill the whole block. Room is left for setbacks.'),
      P('Could have', 'Could have', 'Dit deel is je reserve: het vervalt als eerste wanneer de tijd krap wordt.', 'This part is your reserve: it is the first to go when time gets tight.'),
      P('Won’t have this time', 'Won’t have this time', 'Deze wensen kosten nu geen inspanning, maar staan wel genoteerd.', 'These wishes cost no effort now, but they are written down.'),
    ],
    work: L('Een nieuw roostersysteem voor een kantine: zonder rooster kan niemand werken, dus dat is een Must. Diensten ruilen kan even via een appgroep: een Should.', 'A new roster system for a canteen: without a roster nobody can work, so that is a Must. Swapping shifts can use a chat group for now: a Should.'),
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
      P('Dun maar compleet', 'Thin but complete', 'Elke stap doet alleen het nodigste en sluit aan op de volgende: de order komt aan.', 'Every step does only what is needed and connects to the next: the order gets through.'),
      P('Helft van elke stap', 'Half of every step', 'Hier is meer gebouwd, maar met gaten: de order blijft steken. Niemand kan ermee werken.', 'More is built, but with holes: the order gets stuck. Nobody can work with it.'),
    ],
    work: L('Begin met één product op één lijn. Dat ene product gaat wel door alle vijf de stappen. De andere producten komen later.', 'Start with one product on one line. That one product does go through all five steps. The other products come later.'),
  },

  'pm.itproject.scopegov.reserve': {
    shape: 'irontwin',
    name: L('De ijzeren driehoek', 'The iron triangle'),
    // https://en.wikipedia.org/wiki/Project_management_triangle : origin unclear, in use since at least the 1950s;
    // Barnes drew one in 1969 with cost, time and quality.
    source: 'https://en.wikipedia.org/wiki/Project_management_triangle',
    by: L('Oorsprong onduidelijk. Martin Barnes tekende er in 1969 een met tijd, geld en kwaliteit', 'Origin unclear. Martin Barnes drew one in 1969 with time, cost and quality'),
    alt: L('Twee driehoeken. Traditioneel ligt de scope vast en bewegen tijd en geld. Bij DSDM liggen tijd en geld vast en beweegt de scope.', 'Two triangles. Traditionally the scope is fixed and time and money move. With DSDM time and money are fixed and the scope moves.'),
    draw: {
      corners: [L('tijd', 'time'), L('geld', 'money'), L('scope', 'scope')],
      views: [{ name: L('Traditioneel', 'Traditional'), fixed: [2] }, { name: L('DSDM', 'DSDM'), fixed: [0, 1] }],
      fixed: L('vast', 'fixed'), moves: L('beweegt', 'moves'),
    },
    parts: [
      P('Drie hoeken', 'Three corners', 'Tijd, geld en scope hangen aan elkaar: zet je alle drie vast, dan is er geen speling.', 'Time, money and scope hang together: fix all three and there is no give.'),
      P('Traditioneel', 'Traditional', 'De lijst met werk ligt vast. Bij tegenslag lopen de datum en de kosten uit.', 'The list of work is fixed. When things go wrong, the date and the costs slip.'),
      P('DSDM', 'DSDM', 'Deze agile methode draait het om: datum en budget staan, het werk beweegt mee.', 'This agile method turns it round: date and budget stand, and the work moves.'),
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
      first: L('eerst vooraf', 'first, in advance'), then: L('dan per leverancier', 'then per vendor'),
    },
    parts: [
      P('Gewicht', 'Weight', 'Hoe zwaar een criterium telt, samen 100%. Dit leg je eerst vooraf vast.', 'How much a criterion counts, 100% together. You fix this first, in advance.'),
      P('Score', 'Score', 'Dan per leverancier: een cijfer van 1 tot 5 voor wat die laat zien.', 'Then per vendor you give a mark from 1 to 5 for what it shows.'),
      P('Punten', 'Points', 'Score maal gewicht. De punten tel je op tot één totaal per leverancier.', 'Score times weight. You add up the points to one total per vendor.'),
    ],
    work: L('Scoort deze leverancier op functionele fit een 4 in plaats van een 3, dan komt er 0,35 bij. Het totaal gaat van 3,45 naar 3,80.', 'If this vendor scores 4 instead of 3 on functional fit, 0.35 is added. The total goes from 3.45 to 3.80.'),
  },

  'pm.itproject.selection.demo': {
    shape: 'sift',
    name: L('Van longlist naar keuze', 'From longlist to choice'),
    own: true,
    alt: L('Een zeef van boven naar beneden: negen namen op de longlist, na de RFI drie op de shortlist, na de RFP één keuze.', 'A sift from top to bottom: nine names on the longlist, three on the shortlist after the RFI, one choice after the RFP.'),
    draw: {
      long: 9, short: 3, longName: L('Longlist', 'Longlist'), rfi: L('korte vragenlijst', 'short questionnaire'),
      shortName: L('Shortlist', 'Shortlist'), rfp: L('voorstel en een prijs', 'proposal and a price'), choice: L('Keuze', 'Choice'), out: L('vallen af', 'drop out'),
    },
    parts: [
      P('Longlist', 'Longlist', 'Alle namen die uit het marktonderzoek komen, meestal acht tot tien.', 'All the names that come out of market research, usually eight to ten.'),
      P('RFI', 'RFI', 'Request for information: een korte vragenlijst. De namen die niet passen, vallen af.', 'Request for information: a short questionnaire. Those who do not fit drop out.'),
      P('Shortlist en RFP', 'Shortlist and RFP', 'Alleen de laatste paar sturen een voorstel en een prijs. Daarna volgt de keuze.', 'Only the last few send a proposal and a price. Then comes the choice.'),
    ],
    work: L('Voor een nieuwe cateraar vind je negen bedrijven. Zes kunnen geen 200 lunches per dag leveren. De drie andere vraag je om een voorstel.', 'For a new caterer you find nine firms. Six cannot deliver 200 lunches a day. You ask the other three for a proposal.'),
  },

  'pm.itproject.tco.hours': {
    shape: 'iceberg',
    name: L('TCO: de ijsberg van de kosten', 'TCO: the cost iceberg'),
    // https://en.wikipedia.org/wiki/Total_cost_of_ownership : popularised by the Gartner Group in 1987. The iceberg is our picture.
    source: 'https://en.wikipedia.org/wiki/Total_cost_of_ownership',
    by: L('Bekend gemaakt door Gartner, 1987. De ijsberg is ons plaatje', 'Made well known by Gartner, 1987. The iceberg is our picture'),
    alt: L('Een ijsberg. Boven water het abonnement. Onder water de partner, je eigen uren en de kosten van vertrekken.', 'An iceberg. Above water the subscription. Under water the partner, your own hours and the cost of leaving.'),
    draw: {
      above: { label: L('Abonnement', 'Subscription'), note: L('of de licentie', 'or licence') },
      below: [
        { label: L('Implementatiepartner', 'Implementation partner'), note: L('en koppelingen', 'and interfaces') },
        { label: L('Eigen uren', 'Own hours'), note: L('en backfill', 'and backfill') },
        { label: L('Vertrekken', 'Leaving'), note: L('data meenemen', 'taking data out') },
      ],
      over: L('zichtbaar', 'visible'), under: L('vijf jaar', 'five years'),
    },
    parts: [
      P('Boven water', 'Above water', 'Zichtbaar is het abonnement of de licentie voor de software zelf, groot in de offerte.', 'What is visible is the subscription or licence for the software itself, large in the quote.'),
      P('Onder water', 'Under water', 'Dit moet je zelf opzoeken: inrichten en koppelingen, eigen uren en backfill, en later data meenemen.', 'You have to look these up: set-up and interfaces, own hours and backfill, and later taking data out.'),
      P('Vijf jaar', 'Five years', 'Je telt alles over dezelfde periode op, zodat twee keuzes te vergelijken zijn.', 'You add everything up over the same period, so that two choices can be compared.'),
    ],
    work: L('Een roostersysteem kost €3.000 per jaar. Met €8.000 voor inrichten en €5.000 aan vervanging van eigen mensen is het over vijf jaar €28.000.', 'A roster system costs €3,000 a year. With €8,000 for set-up and €5,000 to cover your own people it is €28,000 over five years.'),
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
      P('A, B en C', 'A, B and C', 'Drie vestigingen. Elke balk gaat van oud systeem naar nieuw systeem op de live-dag.', 'Three sites. Each bar goes from old system to new system on its go-live day.'),
      P('Big bang', 'Big bang', 'Eén omschakeling voor iedereen. Een fout raakt dan alles tegelijk.', 'One switchover for everyone. A fault then hits everything at once.'),
      P('Gefaseerd', 'Phased', 'A gaat als pilot voor, B en C leren ervan. Zolang draaien oud en nieuw naast elkaar.', 'A goes first as the pilot and B and C learn. Old and new run side by side.'),
    ],
    work: L('Een bakker met drie winkels krijgt een nieuwe kassa. Winkel A begint in februari, B in maart en C in april, ruim voor de drukke zomer.', 'A baker with three shops gets a new till. Shop A starts in February, B in March and C in April, well before the busy summer.'),
  },

  'pm.itproject.uat.keyusers': {
    shape: 'vee',
    name: L('Het V-model van testen', 'The V-model of testing'),
    // https://en.wikipedia.org/wiki/V-model : developed in Germany and the United States in the late 1980s. The three pairs are the lesson's levels.
    source: 'https://en.wikipedia.org/wiki/V-model',
    by: L('Uit de systeemkunde, eind jaren tachtig, in Duitsland en de VS. De drie paren zijn de niveaus uit de les', 'From systems engineering, late 1980s, in Germany and the US. The three pairs are the levels from the lesson'),
    alt: L('Een V. Links wat gevraagd is, van behoefte tot configuratie. Rechts op dezelfde hoogte de test ervan: UAT, ketentest en systeemtest.', 'A V. On the left what was asked, from need to configuration. On the right at the same height its test: UAT, chain test and system test.'),
    draw: {
      left: [L('wat de gebruiker nodig heeft', 'what the user needs'), L('het hele proces', 'the whole process'), L('de configuratie', 'the configuration')],
      right: [L('UAT', 'UAT'), L('ketentest', 'chain test'), L('systeemtest', 'system test')],
      build: L('inrichten', 'set up'), ask: L('gevraagd', 'asked'), check: L('getest', 'tested'),
    },
    parts: [
      P('Linkerbeen', 'Left leg', 'Eerst wat de gebruiker nodig heeft, dan het hele proces, dan de configuratie. Daarna kun je inrichten.', 'First what the user needs, then the whole process, then the configuration. After that you can set up.'),
      P('Rechterbeen', 'Right leg', 'Van beneden naar boven test je steeds een groter geheel.', 'From bottom to top you test a bigger whole each time.'),
      P('Stippellijn', 'Dotted line', 'Elke test hoort bij wat op dezelfde hoogte gevraagd is. Daartegen beoordeel je de uitkomst.', 'Each test belongs to what was asked at the same height. You judge the result against that.'),
    ],
    work: L('Nieuw roostersysteem: eerst test de partner of de regel voor ruilen goed staat, dan of de uren bij de salarissen aankomen, dan plannen ploegleiders er zelf mee.', 'New roster system: first the partner tests the rule for swapping, then whether the hours reach payroll, then shift leaders plan with it themselves.'),
  },

  'pm.itproject.fitgap.custom': {
    shape: 'fitgap',
    name: L('Fit-gapanalyse', 'Fit-gap analysis'),
    own: true,
    alt: L('Boven de vier stappen van het pakket, onder de vier stappen van jouw proces. Stap 3 verschilt. Daaronder vier antwoorden.', 'Above, the four steps of the package; below, the four steps of your process. Step 3 differs. Below it, four answers.'),
    draw: {
      steps: 4, gap: 2, yours: L('jouw proces', 'your process'), standard: L('de standaard', 'the standard'), fit: L('fit', 'fit'), gapName: L('gap', 'gap'),
      answers: [L('proces aanpassen', 'change your process'), L('configuratie', 'configuration'), L('uitbreiding naast het systeem', 'extension next to the system'), L('maatwerk', 'customisation')],
    },
    parts: [
      P('Vergelijken', 'Comparing', 'Je legt jouw proces stap voor stap naast wat het pakket standaard doet.', 'You lay your process step by step beside what the package does as standard.'),
      P('Fit en gap', 'Fit and gap', 'Past een stap, dan is het een fit. Past hij niet, dan heb je een gat.', 'If a step matches, it is a fit. If it does not, you have a gap.'),
      P('Vier antwoorden', 'Four answers', 'Voor elk gat kies je apart: jij verandert, je stelt in, je zet iets ernaast of je bouwt.', 'For each gap you choose separately: you change, you set, you add alongside or you build.'),
    ],
    work: L('Een kantine wil na 10 uur geen bestellingen meer. Heeft de kassa daar een instelling voor, dan is het configuratie en hoeft niemand te bouwen.', 'A canteen wants no orders after 10 o’clock. If the till has a setting for that, it is configuration and nobody has to build anything.'),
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
      P('Freeze', 'Freeze', 'Vanaf hier boekt niemand meer in het oude systeem.', 'From here nobody books in the old system any more.'),
      P('Point of no return', 'Point of no return', 'Tot dit moment zeg je: terug kan nog. Daarna zet je het oude systeem niet meer terug.', 'Up to here you can still go back. After it you no longer restore the old system.'),
      P('Terugzetten', 'Restore', 'Dit duurt zelf ook uren. Die trek je van maandagochtend af, met wat ruimte erbij.', 'This takes hours too. You count them back from Monday morning, with some room to spare.'),
    ],
    work: L('Hier zegt de sponsor uiterlijk zondag om 14:00 ja of nee. Bij nee staat het oude systeem om 22:00 weer klaar, 8 uur voor de eerste ploeg.', 'Here the sponsor says yes or no by Sunday 14:00 at the latest. On a no, the old system is back at 22:00, 8 h before the first shift.'),
  },
};

// Six model cards as data. In the app this is src/content/courses/models/<moduleId>.js, one entry per model.
// draw: what the shape needs, only labels and numbers. parts: the back, in the words of the drawing.
const L = (nl, en) => ({ nl, en });

export const MODELS = [
  {
    id: 'pm.strategy.disciplines.triangle', // the lesson is in the strategy proposal, not written yet
    shape: 'triangle',
    name: L('Waardedisciplines', 'Value disciplines'),
    source: 'https://hbr.org/1993/01/customer-intimacy-and-other-value-disciplines',
    by: L('Naar Michael Treacy en Fred Wiersema, 1993. Veel gebruikt, weinig getest.', 'After Michael Treacy and Fred Wiersema, 1993. Widely used, little tested.'),
    alt: L('Driehoek met drie hoeken. Het gekleurde vlak reikt ver naar operational excellence en blijft bij de andere twee op de lijn goed genoeg.', 'Triangle with three corners. The coloured area reaches far towards operational excellence and stays at the good-enough line for the other two.'),
    draw: {
      corners: [L('Operational excellence', 'Operational excellence'), L('Customer intimacy', 'Customer intimacy'), L('Product leadership', 'Product leadership')],
      pull: [0.92, 0.36, 0.36],
      floor: { at: 0.36, label: L('goed genoeg', 'good enough') },
    },
    parts: [
      [L('Operational excellence', 'Operational excellence'), L('Goede kwaliteit tegen een lage prijs, zonder gedoe.', 'Good quality at a low price, without hassle.')],
      [L('Customer intimacy', 'Customer intimacy'), L('De klant heel goed kennen en een passende oplossing leveren.', 'Know the customer very well and deliver a solution that fits.')],
      [L('Product leadership', 'Product leadership'), L('Steeds het beste of nieuwste product.', 'The best or newest product, again and again.')],
      [L('Goed genoeg', 'Good enough'), L('In één hoek blink je uit. In de andere twee mag je niet te ver achterblijven.', 'You excel in one corner. In the other two you must not fall too far behind.')],
    ],
    work: L('Je klant wil de laagste prijs én elk product op maat. Vraag de directie: in welke hoek willen jullie de beste zijn?', 'Your client wants the lowest price and every product made to measure. Ask the directors: in which corner do you want to be the best?'),
  },
  {
    id: 'eng.improve.pdca.cycle',
    shape: 'loop',
    name: L('PDCA', 'PDCA'),
    source: 'https://en.wikipedia.org/wiki/PDCA',
    by: L('Naar Walter Shewhart (1939) en W. Edwards Deming (vanaf 1950)', 'After Walter Shewhart (1939) and W. Edwards Deming (from 1950)'),
    alt: L('Kring van vier stappen: Plan, Do, Check, Act. Een stippellijn loopt van Plan naar Check: de voorspelling.', 'Ring of four steps: Plan, Do, Check, Act. A dashed line runs from Plan to Check: the prediction.'),
    draw: {
      steps: [L('Plan', 'Plan'), L('Do', 'Do'), L('Check', 'Check'), L('Act', 'Act')],
      link: { from: 0, to: 2, label: L('voorspelling', 'prediction') },
    },
    parts: [
      [L('Plan', 'Plan'), L('Zoek de oorzaak, kies een maatregel en voorspel het resultaat.', 'Find the cause, choose a countermeasure and predict the result.')],
      [L('Do', 'Do'), L('Probeer het klein uit.', 'Try it on a small scale.')],
      [L('Check', 'Check'), L('Leg het resultaat naast je voorspelling.', 'Put the result next to your prediction.')],
      [L('Act', 'Act'), L('Werkt het? Maak er de standaard van. Zo niet, pas aan en ga nog een ronde.', 'Does it work? Make it the standard. If not, adjust and go round again.')],
    ],
    work: L('“Als we de koelemulsie elke dag meten, zakken roestplekken binnen twee weken onder 1%.” Zonder zo’n zin valt er bij Check niets te vergelijken.', '“If we check the coolant every day, rust spots drop below 1% within two weeks.” Without a sentence like that, there is nothing to compare at Check.'),
  },
  {
    id: 'pm.intake.stakeholders.map',
    shape: 'quad',
    name: L('Stakeholdermap', 'Stakeholder map'),
    // His paper is in the proceedings of 1981; "1991" in many texts goes back to a citation of that same conference.
    source: 'https://aisel.aisnet.org/icis1981/',
    by: L('Meestal toegeschreven aan Aubrey Mendelow, 1981 (vaak staat er 1991)', 'Usually credited to Aubrey Mendelow, 1981 (many texts say 1991)'),
    alt: L('Vier vakken: invloed omhoog, belang naar rechts. Rechtsboven, veel invloed en veel belang: wekelijks betrekken.', 'Four boxes: influence upwards, interest to the right. Top right, high influence and high interest: involve weekly.'),
    draw: {
      y: L('Invloed', 'Influence'), x: L('Belang', 'Interest'), on: 1,
      cells: [L('Tevreden houden', 'Keep satisfied'), L('Wekelijks betrekken', 'Involve weekly'), L('In de gaten houden', 'Keep an eye on them'), L('Goed informeren', 'Keep informed')],
    },
    parts: [
      [L('Invloed en belang', 'Influence and interest'), L('Kan iemand het project stoppen? Verandert zijn of haar werk?', 'Can someone stop the project? Does their work change?')],
      [L('Wekelijks betrekken', 'Involve weekly'), L('Veel van allebei. Verras ze nooit.', 'High on both. Never surprise them.')],
      [L('Tevreden houden', 'Keep satisfied'), L('Korte updates in hun taal.', 'Short updates in their terms.')],
      [L('Goed informeren', 'Keep informed'), L('Zij kennen de details.', 'They know the details.')],
      [L('In de gaten houden', 'Keep an eye on them'), L('Weinig van allebei.', 'Low on both.')],
    ],
    work: L('Bij een netbeheerder beslissen de teamleiders welke ploeg waarheen gaat. Niemand had ze uitgenodigd. Op je map staan ze rechtsboven.', 'At a grid operator the team leads decide which crew goes where. Nobody had invited them. On your map they are top right.'),
  },
  {
    id: 'eng.maintenance.failure.bathtub',
    shape: 'curve',
    name: L('Badkuipkromme', 'Bathtub curve'),
    source: 'https://en.wikipedia.org/wiki/Bathtub_curve',
    by: L('Uit de betrouwbaarheidstechniek, geen vaste bedenker', 'From reliability engineering, no single author'),
    alt: L('Lijn in de vorm van een badkuip: eerst veel storingen, dan lang weinig, aan het eind weer meer.', 'Line in the shape of a bathtub: many failures first, then few for a long time, then more again at the end.'),
    draw: {
      y: L('faalkans', 'failure rate'), x: L('leeftijd', 'age'),
      zones: [{ to: 26, label: L('begin', 'early') }, { to: 72, label: L('toeval', 'random') }, { to: 100, label: L('slijtage', 'wear-out') }],
      line: [[2, 94], [8, 58], [16, 32], [26, 20], [40, 16], [56, 16], [72, 21], [83, 40], [92, 68], [98, 94]],
    },
    parts: [
      [L('Begin', 'Early'), L('Fouten bij de montage of een slecht onderdeel. Nieuw is dus niet altijd veilig.', 'Assembly errors or a bad part. So new is not always safe.')],
      [L('Toeval', 'Random'), L('De kans blijft lang gelijk. Vooraf vervangen helpt hier niet.', 'The chance stays the same for a long time. Replacing in advance does not help here.')],
      [L('Slijtage', 'Wear-out'), L('Het onderdeel wordt oud. Nu helpt vervangen wel.', 'The part gets old. Now replacing does help.')],
      [L('Let op', 'Note'), L('Lang niet elke machine volgt deze lijn.', 'Many machines do not follow this line.')],
    ],
    work: L('Na elke grote onderhoudsbeurt valt de pomp in week één uit. Dat is het begin van de badkuip: kijk naar de montage, niet naar de leeftijd.', 'After every major service the pump fails in week one. That is the start of the bathtub: look at the assembly, not at the age.'),
  },
  {
    id: 'perf.kpis.drivers.read',
    shape: 'tree',
    name: L('Driverboom', 'Driver tree'),
    source: 'https://en.wikipedia.org/wiki/DuPont_analysis',
    by: L('Ook: KPI-boom. Een oud idee: rond 1920 splitste DuPont zijn rendement al op in factoren', 'Also: KPI tree. An old idea: around 1920 DuPont already split its return into factors'),
    alt: L('Boom met bovenaan de doorlooptijd van een aansluiting, daaronder drie takken met elk twee kleinere takken. Het pad via klussen die niet klaar zijn is gekleurd.', 'Tree with the lead time of a connection on top, three branches below it and two smaller ones under each. The path through jobs not ready is coloured.'),
    draw: {
      root: L('Doorlooptijd van een nieuwe aansluiting', 'Lead time of a new connection'),
      path: [1, 1],
      branches: [
        { label: L('Voorbereiding', 'Preparation'), leaves: [L('intake en ontwerp', 'intake and design'), L('vergunning', 'permits')] },
        { label: L('Wachten op een ploeg', 'Waiting for a crew'), leaves: [L('te weinig ploegen', 'too few crews'), L('klussen niet klaar', 'jobs not ready')] },
        { label: L('Uitvoeren', 'Execution'), leaves: [L('de klus zelf', 'the job itself'), L('meter plaatsen', 'fitting the meter')] },
      ],
    },
    parts: [
      [L('Van boven naar beneden', 'From top to bottom'), L('Waar hangt dit getal van af?', 'What does this number depend on?')],
      [L('Van beneden naar boven', 'From bottom to top'), L('Wat verandert er bovenaan als dit beter wordt?', 'What changes at the top if this gets better?')],
      [L('Onderste takken', 'Lowest branches'), L('Hier kan een team iets doen. Geef zo’n tak een eigenaar.', 'Here a team can do something. Give such a branch an owner.')],
    ],
    work: L('Het gekleurde pad: klussen niet klaar, dus langer wachten op een ploeg, dus een langere doorlooptijd. Zijn meer klussen klaar voor de start, dan is de klant eerder aangesloten.', 'The coloured path: jobs not ready, so a longer wait for a crew, so a longer lead time. If more jobs are ready to start, the customer is connected sooner.'),
  },
  {
    id: 'speak.words.tone.build',
    shape: 'stones',
    own: true,
    name: L('Zien, denken, willen', 'See, think, want'),
    by: L('Eigen tekening van Vantage Point', 'Our own Vantage Point drawing'),
    alt: L('Drie stenen door het water: zie, denk, wil. Je springt van je eigen oever naar die van de ander.', 'Three stones across the water: see, think, want. You hop from your own bank to the other person’s.'),
    draw: {
      from: L('jij', 'you'), to: L('de ander', 'the other person'),
      steps: [L('Zie', 'See'), L('Denk', 'Think'), L('Wil', 'Want')],
    },
    parts: [
      [L('Zie', 'See'), L('Iets wat de ander kan nagaan.', 'Something the other person can check.')],
      [L('Denk', 'Think'), L('Wat dat betekent voor het werk, niet wat je van de persoon vindt.', 'What that means for the work, not what you think of the person.')],
      [L('Wil', 'Want'), L('Eén ding dat de ander kan doen.', 'One thing they can do.')],
      [L('Steen overslaan?', 'Skip a stone?'), L('Zonder “zie” klinkt je vraag als een verwijt.', 'Without “see”, your request sounds like blame.')],
    ],
    work: L('“De cijfers kwamen twee keer op woensdag. Dan krijg ik het rapport donderdag niet af. Stuur je ze voortaan op dinsdag?”', '“The figures came on Wednesday twice. Then I can’t finish the report by Thursday. Will you send them on Tuesday from now on?”'),
  },
];

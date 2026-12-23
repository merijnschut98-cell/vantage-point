// Six model cards as data. In the app this is src/content/courses/models/<moduleId>.js, one entry per model.
// draw: what the shape needs, only labels and numbers. parts: the back, in the words of the drawing.
const L = (nl, en) => ({ nl, en });

export const MODELS = [
  {
    id: 'pm.strategy.disciplines.triangle', // the lesson is in the strategy proposal, not written yet
    shape: 'triangle',
    name: L('Waardedisciplines', 'Value disciplines'),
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
    work: L('“Als we de koelvloeistof elke dag meten, daalt roest binnen twee weken onder 1%.” Zonder zo’n zin valt er bij Check niets te vergelijken.', '“If we check the coolant every day, rust drops below 1% within two weeks.” Without a sentence like that, there is nothing to compare at Check.'),
  },
  {
    id: 'pm.intake.stakeholders.map',
    shape: 'quad',
    name: L('Stakeholderkaart', 'Stakeholder map'),
    by: L('Meestal toegeschreven aan Aubrey Mendelow, 1991', 'Usually credited to Aubrey Mendelow, 1991'),
    alt: L('Vier vakken: invloed omhoog, belang naar rechts. Rechtsboven, veel invloed en veel belang: wekelijks betrekken.', 'Four boxes: influence upwards, interest to the right. Top right, high influence and high interest: involve weekly.'),
    draw: {
      y: L('Invloed', 'Influence'), x: L('Belang', 'Interest'), on: 1,
      cells: [L('Tevreden houden', 'Keep satisfied'), L('Wekelijks betrekken', 'Involve weekly'), L('In de gaten houden', 'Keep an eye on'), L('Goed informeren', 'Keep informed')],
    },
    parts: [
      [L('Invloed', 'Influence'), L('Kan deze persoon het project stoppen of versnellen?', 'Can this person stop the project or speed it up?')],
      [L('Belang', 'Interest'), L('Verandert zijn of haar werk?', 'Does their work change?')],
      [L('Wekelijks betrekken', 'Involve weekly'), L('Veel van allebei. Deze mensen wil je nooit verrassen.', 'High on both. Never let these people be surprised.')],
      [L('Goed informeren', 'Keep informed'), L('Weinig invloed, maar zij kennen de details.', 'Little influence, but they know the details.')],
    ],
    work: L('Bij een netbeheerder beslissen de teamleiders welke ploeg waarheen gaat. Niemand had ze uitgenodigd. Op je kaart staan ze rechtsboven.', 'At a grid operator the team leads decide which crew goes where. Nobody had invited them. On your map they are top right.'),
  },
  {
    id: 'eng.maintenance.failure.bathtub',
    shape: 'curve',
    name: L('Badkuipcurve', 'Bathtub curve'),
    by: L('Uit de betrouwbaarheidstechniek, geen vaste bedenker', 'From reliability engineering, no single author'),
    alt: L('Lijn in de vorm van een badkuip: eerst veel storingen, dan lang weinig, aan het eind weer meer.', 'Line in the shape of a bathtub: many failures first, then few for a long time, then more again at the end.'),
    draw: {
      y: L('storingen', 'failures'), x: L('leeftijd', 'age'),
      zones: [{ to: 26, label: L('begin', 'early') }, { to: 72, label: L('toeval', 'random') }, { to: 100, label: L('slijtage', 'wear-out') }],
      line: [[2, 94], [8, 58], [16, 32], [26, 20], [40, 16], [56, 16], [72, 21], [83, 40], [92, 68], [98, 94]],
    },
    parts: [
      [L('Begin', 'Early'), L('Fouten bij de montage of een slecht onderdeel. Nieuw is dus niet altijd veilig.', 'Assembly errors or a bad part. So new is not always safe.')],
      [L('Toeval', 'Random'), L('De kans blijft lang gelijk. Op tijd vervangen helpt hier niet.', 'The chance stays the same for long. Replacing on time does not help here.')],
      [L('Slijtage', 'Wear-out'), L('Het onderdeel wordt oud. Nu helpt vervangen wel.', 'The part gets old. Now replacing does help.')],
      [L('Let op', 'Note'), L('Lang niet elke machine volgt deze lijn.', 'Far from every machine follows this line.')],
    ],
    work: L('Na elke grote onderhoudsbeurt valt de pomp in week één uit. Dat is het begin van de badkuip: kijk naar de montage, niet naar de leeftijd.', 'After every major service the pump fails in week one. That is the start of the bathtub: look at the assembly, not at the age.'),
  },
  {
    id: 'perf.kpis.drivers.tree',
    shape: 'tree',
    name: L('KPI-boom', 'KPI tree'),
    by: L('Een oud idee: DuPont ontleedde rond 1920 al zo zijn rendement', 'An old idea: around 1920 DuPont already took its return apart like this'),
    alt: L('Boom met bovenaan de doorlooptijd van een aansluiting, daaronder drie takken met elk twee kleinere takken. Het pad via niet startklaar werk is gekleurd.', 'Tree with the lead time of a connection on top, three branches below it and two smaller ones under each. The path through jobs not ready is coloured.'),
    draw: {
      root: L('Doorlooptijd aansluiting', 'Lead time of a connection'),
      path: [1, 1],
      branches: [
        { label: L('Voorbereiding', 'Preparation'), leaves: [L('intake en ontwerp', 'intake and design'), L('vergunning', 'permits')] },
        { label: L('Wachten op ploeg', 'Waiting for a crew'), leaves: [L('te weinig ploegen', 'too few crews'), L('werk niet startklaar', 'jobs not ready')] },
        { label: L('Uitvoering', 'Doing the job'), leaves: [L('het werk zelf', 'the job itself'), L('meter plaatsen', 'fitting the meter')] },
      ],
    },
    parts: [
      [L('Van boven naar beneden', 'From top to bottom'), L('Waar hangt dit getal van af?', 'What does this number depend on?')],
      [L('Van beneden naar boven', 'From bottom to top'), L('Wat verandert er bovenaan als dit beter wordt?', 'What changes at the top if this gets better?')],
      [L('Onderste takken', 'Lowest branches'), L('Hier kan een team iets doen. Geef zo’n tak een eigenaar.', 'Here a team can do something. Give such a branch an owner.')],
    ],
    work: L('Is meer werk startklaar, dan wacht een ploeg minder en is de klant eerder aangesloten. Dat is het gekleurde pad.', 'If more jobs are ready, a crew waits less and the customer is connected sooner. That is the coloured path.'),
  },
  {
    id: 'speak.words.tone.stones',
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

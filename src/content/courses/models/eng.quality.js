// The model cards of eng.quality (design 2026-12-23): { [cardId]: card }, the id ends in the micro lesson that shows it.
// shape and draw go to src/ui/modelshapes.js, parts and work stand on the back. by needs a source; own: our own picture.
// Still waiting for a drawing: docs/superpowers/content/drafts/model-shapes-wanted-6.md.
const L = (nl, en) => ({ nl, en });
const P = (a, b, c, d) => [L(a, b), L(c, d)];

export default {
  // Sources (opened 26 Dec): https://isixsigma.com/dictionary/hidden-factory-the (RTY multiplies first-attempt yields; the
  // hidden factory is rework and scrap; quotes Feigenbaum). 0.95 x 0.98 x 0.97 = 0.90307; after two steps 0.931.
  'eng.quality.sigma.rty': {
    name: L('Ketenrendement en het verborgen fabriekje', 'Rolled throughput yield and the hidden factory'),
    shape: 'shrink',
    draw: {
      unit: L('%', '%'),
      bars: [
        { label: L('Producten', 'Products'), value: 100 },
        { step: L('FPY 95%', 'FPY 95%'), label: L('In één keer goed', 'Right first time'), value: 95 },
        { step: L('FPY 98%', 'FPY 98%'), label: L('In één keer goed', 'Right first time'), value: 93 },
        { step: L('FPY 97%', 'FPY 97%'), label: L('Ketenrendement', 'RTY'), value: 90 },
      ],
    },
    alt: L('Vier balken die korter worden: 100% erin, na drie stappen is 90% in één keer goed gegaan.', 'Four shrinking bars: 100% go in, after three steps 90% have come through right first time.'),
    parts: [
      P('Goed-in-één-keer (FPY)', 'First pass yield (FPY)', 'Het deel dat een stap in één keer goed doorloopt.', 'The share that gets through a step right first time.'),
      P('Ketenrendement', 'Rolled throughput yield', 'Vermenigvuldigen: FPY 95%, FPY 98% en FPY 97% geven zo’n 90%.', 'Multiply: FPY 95%, FPY 98% and FPY 97% give about 90%.'),
      P('Verborgen fabriekje', 'Hidden factory', 'Herstelwerk dat in geen eindcijfer opduikt: hersteld telt als goed.', 'Repair work that no final figure shows: repaired counts as good.'),
    ],
    work: L('In een lakkerij gaat de grondlaag bij 80% in één keer goed en de aflak bij 75%. Het ketenrendement is dan 60%.', 'In a paint shop the primer is right first time for 80% and the top coat for 75%. The rolled throughput yield is then 60%.'),
    by: L('Six Sigma-praktijk; Armand Feigenbaum beschreef het verborgen fabriekje.', 'Six Sigma practice; Armand Feigenbaum described the hidden factory.'),
    source: 'https://isixsigma.com/dictionary/hidden-factory-the',
  },

  // Our own picture of the lesson's three scores, each with its own lever.
  'eng.quality.fmea.levers': {
    name: L('FMEA: drie scores, drie hefbomen', 'FMEA: three scores, three levers'),
    shape: 'blocks',
    draw: {
      note: L('Drie scores', 'Three scores'),
      top: L('Faalwijze', 'Failure mode'),
      points: [L('Ernst', 'Severity'), L('Kans', 'Occurrence'), L('Detectie', 'Detection')],
      under: [L('Ander ontwerp', 'Design change'), L('Preventie', 'Prevention'), L('Betere controle', 'Better checks')],
    },
    alt: L('Een faalwijze met drie scores eronder, ernst, kans en detectie, elk met de maatregel die hem verlaagt.', 'A failure mode with three scores below, severity, occurrence and detection, each with the action that lowers it.'),
    parts: [
      P('Ernst', 'Severity', 'Hoe erg het effect is, 1 tot 10; 9 of 10 raakt veiligheid of wet.', 'How bad the effect is, 1 to 10; a 9 or 10 touches safety or law.'),
      P('Kans op optreden', 'Occurrence', 'Hoe waarschijnlijk de oorzaak is. Een poka-yoke maakt de fout onmogelijk.', 'How likely the cause is. A poka-yoke makes the error impossible.'),
      P('Detectie', 'Detection', 'Omgekeerde schaal: 1 is vrijwel zeker gevonden, 10 is geen kans.', 'The scale runs backwards: 1 is almost certainly caught, 10 is no chance.'),
    ],
    work: L('Koelvloeistof is giftig. Een ander ontwerp zonder gif verlaagt de ernst, een betere slangklem de kans, een lektest de detectiescore.', 'Coolant is toxic. A design change to a non-toxic one lowers severity, a better hose clamp occurrence, a leak test the detection score.'),
    own: true,
  },

  // Sources (opened 26 Dec): https://www.aiag.org/training-and-resources/manuals/details/CP-1 (AIAG publishes the Control
  // Plan manual); columns as in https://support.ptc.com/help/wrr/r12.0.0.0/en/wrr/ReferenceGuide/fmea/fmea_control_plans_table.html
  // The row is the lesson's own example row, read downwards.
  'eng.quality.controlplan.plan': {
    name: L('Control plan: één regel', 'Control plan: one row'),
    shape: 'sheet',
    draw: {
      widths: [112, 184],
      rows: [
        { cells: [L('Spec', 'Spec'), L('Boring Ø30 +0,021/0', 'Bore Ø30 +0.021/0')] },
        { cells: [L('Meetmiddel', 'Gauge'), L('Luchtmeter', 'Air gauge')] },
        { cells: [L('Frequentie', 'Frequency'), L('1 op de 20 stuks', '1 part in 20')] },
        { cells: [L('Wie meet', 'Who checks'), L('Operator', 'Operator')] },
        { cells: [L('Reactieplan', 'Reaction plan'), L('Bij afwijking: stoppen', 'If out: stop')] },
      ],
    },
    alt: L('Eén regel van een control plan, van boven naar beneden: spec, meetmiddel, frequentie, wie meet, reactieplan.', 'One row of a control plan, read downwards: spec, gauge, frequency, who checks, reaction plan.'),
    parts: [
      P('Eén regel per kenmerk', 'One row per characteristic', 'Op het echte blad staat alles naast elkaar, ook hoe je vastlegt: SPC-kaart.', 'The real sheet puts all this side by side, plus how to record: SPC chart.'),
      P('Reactieplan', 'Reaction plan', 'Ook: tot de laatste goede meting in quarantaine, teamleider bellen.', 'Also: quarantine back to the last good check, call the team leader.'),
      P('Van FMEA naar werkvloer', 'From FMEA to shop floor', 'Een risico uit de FMEA krijgt hier een echte controle.', 'A risk from the FMEA gets a real check here.'),
    ],
    work: L('De lasser meet bij elk tiende frame of de las minstens 4 mm is. Is hij te klein, dan stopt hij en zet hij de frames sinds de laatste goede meting apart.', 'The welder checks on every tenth frame that the weld is at least 4 mm. If it is too small, he stops and sets aside the frames since the last good check.'),
    by: L('AIAG geeft het Control Plan-handboek uit.', 'AIAG publishes the Control Plan manual.'),
    source: 'https://www.aiag.org/training-and-resources/manuals/details/CP-1',
  },
};

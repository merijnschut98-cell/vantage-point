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
      P('Goed-in-één-keer (FPY)', 'First pass yield (FPY)', 'Het deel dat in één keer goed door een stap gaat, zonder herstel of afkeur.', 'The share that goes through a step right first time, without repair or scrap.'),
      P('Ketenrendement', 'Rolled throughput yield', 'Vermenigvuldigen, niet middelen: FPY 95%, FPY 98% en FPY 97% geven samen zo’n 90%.', 'Multiply, do not average: FPY 95%, FPY 98% and FPY 97% together give about 90%.'),
      P('Verborgen fabriekje', 'Hidden factory', 'Het herstelwerk dat in geen eindcijfer opduikt, omdat een hersteld product als goed telt.', 'The repair work that no final figure shows, because a repaired product counts as good.'),
    ],
    work: L('Een lakkerij heeft twee stappen met 90% en 80% in één keer goed. Ketenrendement: 72%. De eindkeuring meldt 99% goed: het herstellen zie je daar niet.', 'A paint shop has two steps with 90% and 80% right first time. Rolled throughput yield: 72%. Final inspection reports 99% good: the repairs do not show there.'),
    by: L('Six Sigma-praktijk. Kwaliteitsdenker Armand Feigenbaum beschreef het verborgen fabriekje.', 'Six Sigma practice. Quality thinker Armand Feigenbaum described the hidden factory.'),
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
    work: L('Koelvloeistof kan lekken en is giftig. Een ander ontwerp met niet-giftige vloeistof verlaagt de ernst, een betere slangklem de kans, een lektest op elk deel de detectiescore.', 'Coolant can leak and is toxic. A non-toxic coolant lowers severity, a better hose clamp lowers occurrence, a leak test on every part lowers the detection score.'),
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
      P('Eén regel per kenmerk', 'One row per characteristic', 'In het echte blad staan de vakken naast elkaar, met ook hoe je vastlegt: hier de SPC-kaart.', 'On the real sheet these stand side by side, plus how you record: an SPC chart.'),
      P('Reactieplan', 'Reaction plan', 'Daarna: alles tot de laatste goede meting in quarantaine en de teamleider bellen.', 'Then: quarantine everything back to the last good check and call the team leader.'),
      P('Van FMEA naar werkvloer', 'From FMEA to shop floor', 'Wat de risicoanalyse (FMEA) als risico vond, krijgt hier een controle die iemand uitvoert.', 'What the risk analysis (FMEA) found as a risk gets a check here that someone carries out.'),
    ],
    work: L('Lasrups minstens 4 mm: lasmaatmeter, elk tiende frame, lasser noteert op een lijst. Te klein: stoppen, frames sinds de vorige goede meting apart, ploegleider erbij.', 'Weld bead at least 4 mm: weld gauge, every tenth frame, welder notes it on a list. Too small: stop, set aside frames since the last good check, fetch the shift leader.'),
    by: L('Kolommen uit de automotive-praktijk; AIAG geeft het Control Plan-handboek uit.', 'Columns from automotive practice; AIAG publishes the Control Plan manual.'),
    source: 'https://www.aiag.org/training-and-resources/manuals/details/CP-1',
  },
};

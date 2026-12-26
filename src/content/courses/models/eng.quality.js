// The model cards of eng.quality (design 2026-12-23): { [cardId]: card }, the id ends in the micro lesson that shows it.
// shape and draw go to src/ui/modelshapes.js, parts and work stand on the back. by needs a source; own: our own picture.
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

  // Sources (opened 26 Dec): https://en.wikipedia.org/wiki/Six_sigma (6 sigma less 1.5 is 4.5, one side: 3.4 per million;
  // Mikel Harry explained the shift; Wheeler calls it arbitrary) and https://www.gigacalculator.com/articles/?p=566 (the shift
  // goes back to Bill Smith's observations at Motorola, Harry made it a fixed rule). The drawing works 4.5 out from 6 and 1.5.
  'eng.quality.sigma.shift': {
    name: L('De 1,5σ-verschuiving', 'The 1.5σ shift'),
    shape: 'bells',
    draw: { limits: 6, shift: 1.5, lsl: L('LSL', 'LSL'), usl: L('USL', 'USL'), short: L('Korte termijn', 'Short term'), long: L('Lange termijn', 'Long term') },
    alt: L('Twee even brede klokken tussen twee grenzen. De tweede ligt 1,5σ naar rechts en houdt daar 4,5σ over.', 'Two bells of the same width between two limits. The second sits 1.5σ to the right, with 4.5σ left on that side.'),
    parts: [
      P('6σ', '6σ', 'Op korte termijn passen er zes standaardafwijkingen tussen het gemiddelde en elke grens (LSL en USL).', 'In the short term six standard deviations fit between the mean and each limit (LSL and USL).'),
      P('1,5σ', '1.5σ', 'Zoveel mag het gemiddelde in deze aanname verlopen. De klok zelf blijft even breed.', 'How far the mean may drift in this assumption. The bell itself stays just as wide.'),
      P('4,5σ', '4.5σ', 'Wat er aan de krapste kant overblijft: 3,4 fouten per miljoen.', 'What is left on the tighter side: 3.4 defects per million.'),
      P('Betwist', 'Disputed', 'Statisticus Donald Wheeler noemt die 1,5 willekeurig.', 'Statistician Donald Wheeler calls the 1.5 arbitrary.'),
    ],
    work: L('Een leverancier zegt: “4 sigma, dus 6.210 DPMO.” Dan zit de verschuiving er al in. Vraag of hij op lange termijn heeft gemeten.', 'A supplier says: “4 sigma, so 6,210 DPMO.” Then the shift is already in it. Ask whether he measured over the long term.'),
    by: L('Bill Smith bij Motorola, jaren tachtig; bekend geworden door Mikel Harry.', 'Bill Smith at Motorola, 1980s; made known by Mikel Harry.'),
    source: 'https://en.wikipedia.org/wiki/Six_sigma',
  },

  // Sources (opened 26 Dec): https://en.wikipedia.org/wiki/Control_chart (variables: X-bar/R, I-MR; attributes: p, c, u) and
  // https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc331.htm (a defect is one fault, a defective piece has at least one).
  // The tree is the lesson's own; nobody made the first one.
  'eng.quality.chartchoice.tree': {
    name: L('Welke regelkaart?', 'Which control chart?'),
    shape: 'choice',
    draw: {
      branches: [
        { label: L('Meten', 'Measuring'), leaves: [{ when: L('Losse meetwaarden', 'Individual readings'), label: L('I-MR', 'I-MR') }, { when: L('Steekproeven van 2 tot 10', 'Subgroups of 2 to 10'), label: L('X-bar/R', 'X-bar/R') }] },
        { label: L('Tellen', 'Counting'), leaves: [{ when: L('Percentage fout', 'Percentage defective'), label: L('p-kaart', 'p chart') }, { when: L('Aantal fouten per eenheid', 'Number of defects per unit'), label: L('c- of u-kaart', 'c or u chart') }] },
      ],
    },
    alt: L('Keuzeboom. Meten: losse waarden op I-MR, steekproeven op X-bar/R. Tellen: percentage fout op de p-kaart, fouten per eenheid op de c- of u-kaart.', 'Decision tree. Measuring: individual readings on I-MR, subgroups on X-bar/R. Counting: percentage defective on a p chart, defects per unit on a c or u chart.'),
    parts: [
      P('Meten', 'Measuring', 'Een waarde op een schaal, zoals gram of graden. Heeft de voorkeur: je ziet een verandering eerder.', 'A value on a scale, such as grams or degrees. Prefer this: you see a change sooner.'),
      P('Tellen', 'Counting', 'Per stuk alleen goed of fout, of meer fouten op één stuk? Dat bepaalt de kaart.', 'Only good or bad per piece, or several defects on one piece? That decides the chart.'),
      P('c- of u-kaart', 'c or u chart', 'De c-kaart als alle eenheden even groot zijn, de u-kaart als ze in grootte verschillen.', 'The c chart if all units are the same size, the u chart if they differ in size.'),
    ],
    work: L('Een schilder telt blaasjes in de lak van deuren, grote en kleine door elkaar. Dat zijn fouten per eenheid, en de deuren verschillen in grootte: een u-kaart.', 'A painter counts blisters in the paint of doors, large and small mixed. Those are defects per unit, and the doors differ in size: a u chart.'),
    own: true,
  },

  // Sources (opened 26 Dec): https://www.siemens.com/en-gb/technology/8d-report/ (D4 follows two paths, why it occurred and
  // why it escaped, with 5 whys on both), https://en.wikipedia.org/wiki/Eight_disciplines_problem_solving (escape point; Ford,
  // manual of 1987), https://qualitymag.com/articles/98954-the-3-legged-5-why-method (a third leg asks about the system).
  'eng.quality.eightd.whys': {
    name: L('5 keer waarom, op twee benen', '5 whys, on two legs'),
    shape: 'legs',
    draw: {
      top: L('Fout bij de klant', 'Defect at the customer'),
      legs: [
        { head: L('Waarom is de fout ontstaan?', 'Why did the defect occur?'), end: L('Oorzaak in het proces', 'Cause in the process') },
        { head: L('Waarom is hij ontsnapt?', 'Why did it escape?'), end: L('Oorzaak bij het weglekpunt', 'Cause at the escape point') },
      ],
      why: L('Waarom?', 'Why?'),
      times: 5,
    },
    alt: L('Een fout bij de klant, met twee ladders van vijf keer waarom: links waarom hij ontstond, rechts waarom hij ontsnapte.', 'A defect at the customer, with two ladders of five whys: on the left why it occurred, on the right why it escaped.'),
    parts: [
      P('Waarom is de fout ontstaan?', 'Why did the defect occur?', 'Blijf “Waarom?” vragen tot de oorzaak in het proces: iets wat je kunt veranderen.', 'Keep asking “Why?” until the cause in the process: something you can change.'),
      P('Waarom is hij ontsnapt?', 'Why did it escape?', 'Zoek het weglekpunt en vraag ook daar door, tot de oorzaak bij het weglekpunt.', 'Find the escape point and keep asking there too, down to the cause at the escape point.'),
      P('Derde been', 'Third leg', 'Sommige klanten vragen er nog een: waarom liet het systeem, zoals training en regels, dit toe?', 'Some customers ask for one more: why did the system, such as training and rules, allow this?'),
    ],
    work: L('Fout bij de klant: een verkeerd etiket. Ontstaan: twee rollen lagen door elkaar, zonder vaste plek. Ontsnapt: de scanner na het plakken controleert de tekst niet.', 'Defect at the customer: a wrong label. Occurred: two rolls were mixed up, with no fixed place. Escaped: the scanner after sticking does not check the text.'),
    by: L('5 keer waarom: Toyota. 8D: Ford, 1987. Twee benen naast elkaar is gewoonte bij toeleveranciers.', '5 whys: Toyota. 8D: Ford, 1987. Two legs side by side is common practice among suppliers.'),
    source: 'https://www.siemens.com/en-gb/technology/8d-report/',
  },

  // Our own picture. Source for the words (opened 26 Dec): https://en.wikipedia.org/wiki/Engineering_tolerance
  // 8 +0.2/-0.2: 7.8 to 8.2, 0.4 wide. The lesson and its questions use 20 +0.05/-0.05, so the card does not.
  'eng.quality.tolerance.nominal': {
    name: L('Het tolerantieveld', 'The tolerance band'),
    shape: 'band',
    draw: { nominal: 8, plus: 0.2, minus: 0.2, digits: 1, unit: 'mm', name: L('Nominale maat', 'Nominal'), lsl: L('LSL', 'LSL'), usl: L('USL', 'USL'), field: L('Tolerantieveld', 'Tolerance band'), out: L('Buiten spec', 'Out of spec') },
    alt: L('Een liniaal met de maat 8 ±0,2 mm: het tolerantieveld loopt van 7,8 tot 8,2, met 8,0 in het midden.', 'A ruler with the size 8 ±0.2 mm: the tolerance band runs from 7.8 to 8.2, with 8.0 in the middle.'),
    parts: [
      P('Nominale maat', 'Nominal', 'De doelwaarde op de tekening, hier 8 mm.', 'The target value on the drawing, here 8 mm.'),
      P('LSL en USL', 'LSL and USL', 'De ondergrens en de bovengrens: de randen van wat de klant accepteert.', 'The lower and the upper limit: the edges of what the customer accepts.'),
      P('Tolerantieveld', 'Tolerance band', 'De hele ruimte tussen de twee grenzen. Bij ±0,2 is dat dus 0,4 mm.', 'All the room between the two limits. With ±0.2 that is 0.4 mm.'),
    ],
    work: L('Op de tekening staat een plaat van 8 ±0,2 mm. Een plaat meet 8,25 mm. Dat is boven de USL van 8,2, dus buiten spec.', 'The drawing shows a plate of 8 ±0.2 mm. A plate measures 8.25 mm. That is above the USL of 8.2, so out of spec.'),
    own: true,
  },

  // Our own picture; the triangle is Pythagoras. Sources (opened 26 Dec): https://en.wikipedia.org/wiki/Tolerance_analysis and
  // https://faculty.washington.edu/fscholz/DATAFILES498B2008/TOLSTACK.pdf (RSS assumes: independent, normal, centred, +/-3 sigma fills the tolerance).
  // 0.3 + 0.4 = 0.7 and the root of 0.09 + 0.16 = 0.5, both exact and drawn on one scale. Nine times 0.1: 0.9 and 0.3.
  'eng.quality.stackup.rss': {
    name: L('Worst case en RSS', 'Worst case and RSS'),
    shape: 'corner',
    draw: { sides: [0.3, 0.4], digits: 1, unit: 'mm', worst: L('Worst case: optellen', 'Worst case: add up'), rss: L('RSS: de schuine zijde', 'RSS: the slanted side') },
    alt: L('Twee toleranties, ±0,3 en ±0,4 mm. Achter elkaar gelegd: ±0,7. Als zijden van een rechte hoek is de schuine zijde ±0,5.', 'Two tolerances, ±0.3 and ±0.4 mm. Laid end to end: ±0.7. As sides of a right angle, the slanted side is ±0.5.'),
    parts: [
      P('Worst case: optellen', 'Worst case: add up', 'Elk deel zit tegelijk op zijn slechtste grens. Dat past altijd, als elk deel binnen spec is.', 'Every part sits at its worst limit at once. That always fits, if every part is within spec.'),
      P('RSS: de schuine zijde', 'RSS: the slanted side', 'De wortel uit de som van de kwadraten: korter dan optellen, want afwijkingen heffen elkaar deels op.', 'The root of the sum of squares: shorter than adding up, because deviations partly cancel out.'),
      P('Aannames van RSS', 'What RSS assumes', 'De maten zijn onafhankelijk. Elk proces is gecentreerd, stabiel en normaal verdeeld; elke tolerantie is ±3σ.', 'The sizes are independent. Every process is centred, stable and normal; every tolerance is ±3σ.'),
    ],
    work: L('Negen pakkingen van ±0,1 mm op elkaar: worst case wijkt de stapel ±0,9 mm af, met RSS ±0,3 mm. Hoe meer delen, hoe groter het verschil.', 'Nine gaskets of ±0.1 mm in a stack: worst case the stack deviates ±0.9 mm, with RSS ±0.3 mm. The more parts, the bigger the difference.'),
    own: true,
  },

  // Source (opened 26 Dec): https://en.wikipedia.org/wiki/Histogram (Pearson, lectures of 1892; adjacent bars; skewed, bimodal).
  'eng.quality.datatools.histogram': {
    name: L('Histogram: de vorm van de spreiding', 'Histogram: the shape of the spread'),
    shape: 'histos',
    draw: {
      panels: [
        { label: L('Eén nette klok', 'One neat bell'), bars: [1, 3, 7, 12, 16, 18, 16, 12, 7, 3, 1] },
        { label: L('Scheef', 'Skewed'), bars: [2, 9, 16, 18, 14, 10, 8, 6, 4, 2, 1] },
        { label: L('Twee bulten', 'Two humps'), bars: [2, 8, 16, 10, 4, 2, 5, 11, 17, 9, 3] },
      ],
      lsl: L('LSL', 'LSL'), usl: L('USL', 'USL'), x: L('Maat', 'Size'),
    },
    alt: L('Drie histogrammen tussen dezelfde grenzen: één klok in het midden, één met een lange staart naar rechts, één met twee bulten.', 'Three histograms between the same limits: one bell in the middle, one with a long tail to the right, one with two humps.'),
    parts: [
      P('Eén nette klok', 'One neat bell', 'De meeste maten liggen rond het midden. Hoe hoger de staaf, hoe vaker die maat voorkomt.', 'Most sizes lie around the middle. The taller the bar, the more often that size occurs.'),
      P('Scheef', 'Skewed', 'Een lange staart naar één kant, zoals bij wachttijden: nooit onder nul, soms veel langer.', 'A long tail to one side, as with waiting times: never below zero, sometimes much longer.'),
      P('Twee bulten', 'Two humps', 'Vaak twee bronnen door elkaar. Splits ze en maak per bron een histogram.', 'Often two sources mixed. Split them and make a histogram for each.'),
      P('LSL en USL', 'LSL and USL', 'Teken de grenzen erbij: is er ruimte aan beide kanten?', 'Draw in the limits: is there room on both sides?'),
    ],
    work: L('De levertijden van een webwinkel tonen twee bulten, rond 2 en rond 9 dagen: artikelen uit eigen voorraad en artikelen die de winkel zelf nog bestelt.', 'The delivery times of a web shop show two humps, around 2 and around 9 days: items from its own stock and items it still has to order.'),
    by: L('De naam komt van Karl Pearson, 1892.', 'The name comes from Karl Pearson, 1892.'),
    source: 'https://en.wikipedia.org/wiki/Histogram',
  },

  // Sources (opened 26 Dec): Steiner 1997, https://uwaterloo.ca/statistics-and-actuarial-science/sites/default/files/uploads/documents/1997_precontrol_qe.pdf
  // (green is the central half; yellow, then measure the next part; first proposed in 1954) and
  // https://www.qualitymag.com/articles/94553-dorian-shainins-influence-on-quality-professionals-part-iv (Satterthwaite, Rath & Strong).
  // Two yellows: https://sixsigmastudyguide.com/pre-control-charts/ (same side: adjust, it has shifted; opposite sides: stop and find
  // out why variation has grown). Steiner gives the short rule, stop and adjust for both.
  'eng.quality.spcpractice.precontrol': {
    name: L('Pre-control', 'Pre-control'),
    shape: 'zones',
    draw: {
      red: L('Rood', 'Red'), yellow: L('Geel', 'Yellow'), green: L('Groen', 'Green'), lsl: L('LSL', 'LSL'), usl: L('USL', 'USL'), half: L('Middelste helft', 'Middle half'),
      stops: [{ signs: ['yellow', 'yellow'], label: L('Twee keer geel op rij', 'Two yellows in a row') }, { signs: ['red'], label: L('Eén keer rood', 'One red') }],
      then: L('Stoppen', 'Stop'),
    },
    alt: L('De tolerantie als verkeerslicht: groen in de middelste helft, geel in de kwarten ernaast, rood erbuiten. Twee keer geel of één keer rood: stoppen.', 'The tolerance as a traffic light: green in the middle half, yellow in the quarters beside it, red outside. Two yellows or one red: stop.'),
    parts: [
      P('Groen', 'Green', 'Doorgaan. De grenzen LSL en USL zijn specgrenzen, geen regelgrenzen.', 'Carry on. The limits LSL and USL are spec limits, not control limits.'),
      P('Geel', 'Yellow', 'Nog binnen spec. Meet meteen het volgende deel: dat beslist.', 'Still within spec. Measure the next part at once: that one decides.'),
      P('Twee keer geel op rij', 'Two yellows in a row', 'Zelfde kant: verschoven, dus bijstellen. Aan elke kant één: te veel spreiding, en dan helpt bijstellen niet.', 'Same side: shifted, so adjust. One on each side: too much spread, and then adjusting does not help.'),
      P('Eén keer rood', 'One red', 'Buiten spec: stoppen en bijstellen, zonder een tweede deel af te wachten.', 'Out of spec: stop and adjust, without waiting for a second part.'),
      P('Kritiek', 'Criticism', 'Past bij een heel capabel proces. Bij een krap proces stuur je bij op ruis.', 'Suits a very capable process. With a tight process you adjust on noise.'),
    ],
    work: L('Een bus moet 30 ±0,2 mm zijn, dus groen is 29,9 tot 30,1. Je meet 30,15 en daarna 30,12: twee keer geel aan dezelfde kant, dus stoppen en bijstellen.', 'A bushing must be 30 ±0.2 mm, so green is 29.9 to 30.1. You measure 30.15 and then 30.12: two yellows on the same side, so stop and adjust.'),
    by: L('Frank Satterthwaite bij Rath & Strong, 1954; bekend geworden door Dorian Shainin.', 'Frank Satterthwaite at Rath & Strong, 1954; made known by Dorian Shainin.'),
    source: 'https://www.qualitymag.com/articles/94553-dorian-shainins-influence-on-quality-professionals-part-iv',
  },
};

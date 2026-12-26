# Drawings wanted for the model cards of eng.quality

Seven of the ten planned cards have no shape that fits. Built already: `sigma.rty` (shrink), `fmea.levers` (blocks), `controlplan.plan` (sheet).

For all drawings: 300 units wide, at most 370 high, colours through `mc-` classes, every text at least 13 units, at most 10 labels. All sources opened 26 December 2026. For every card: the micro lesson gets `model: { id, after: 0 }`; read its questions and turn one that asks exactly what the card shows into a case (same kind, right answer at the same place, at most 40 words).

## 1. `eng.quality.sigma.shift` (micro lesson sigma/shift)

**Draw:** two equal bells on one axis between two limits. x = 150 + 20 z (one sigma is 20 units). Axis at y = 230. Curve y = 230 - 130 exp(-z²/2). Upright lines LSL at x = 30 (z = -6) and USL at x = 270 (z = +6), from y = 60 to 230. Bell A centred at x = 150, solid (`mc-curve`). Bell B centred at x = 180 (+1.5 sigma), dashed. Arrow from x = 150 to 180 at y = 88, labelled 1,5σ. Bracket from 150 to 270 at y = 40 labelled 6σ. Bracket from 180 to 270 at y = 68 labelled 4,5σ. Legend below at y = 265 and 290.
Check: from 180 to 270 is 90 units, 4.5 sigma. 6σ centred: about 0.002 ppm (two sides). 4.5σ one side: 3.4 ppm.

**Labels (nl / en):** LSL; USL; 6σ; 1,5σ / 1.5σ; 4,5σ / 4.5σ; Korte termijn / Short term; Lange termijn: verschoven / Long term: shifted.

**Back:** name "De 1,5σ-verschuiving / The 1.5σ shift".
- Sigma-niveau: hoeveel standaardafwijkingen er passen tussen gemiddelde en dichtstbijzijnde grens. / Sigma level: how many standard deviations fit between mean and nearest limit.
- Verschuiving: een aanname dat het gemiddelde op lange termijn tot 1,5σ verloopt. / Shift: an assumption that the mean drifts up to 1.5σ in the long run.
- Betwist: een ervaringsgetal, geen natuurwet; Donald Wheeler ziet er geen grond voor. / Disputed: a figure from experience, not a law; Donald Wheeler sees no basis for it.

**Example:** "Een leverancier zegt 4 sigma, met verschuiving gerekend: 6.210 DPMO. Vraag of er echt is gemeten op lange termijn, en liever naar ppm en Ppk." / "A supplier says 4 sigma, with the shift: 6,210 DPMO. Ask whether long-term data were measured, and rather for ppm and Ppk."

**By:** Motorola; the 1.5 is often tied to Mikel Harry. Source: https://en.wikipedia.org/wiki/Six_sigma
**Question beside:** recall r2 ("which change did Motorola assume?") asks what the card shows.

## 2. `eng.quality.chartchoice.tree` (chartchoice/tree)

**Draw:** a two-level decision tree. Dot at (150, 6) with lines to two boxes: "Meten" (x 2, y 20, w 144, h 40) and "Tellen" (x 154, same size). Under each, two pairs of condition plus chart, joined by a line down the left edge of the column: condition (no box) centred at y = 86, chart box y 100 h 50 (`mc-cell-on`); condition at y = 178, chart box y 192 h 50. Height about 250.
Left: "1 meting" gives I-MR; "2 tot 10" gives X-bar/R. Right: "foute stuks" gives p-kaart; "fouten per eenheid" gives c- of u-kaart.

**Labels (nl / en):** Meten / Measuring; Tellen / Counting; 1 per moment / 1 per moment; 2 tot 10 per moment / 2 to 10 per moment; Foute stuks / Defective pieces; Fouten per eenheid / Defects per unit; I-MR; X-bar/R; p-kaart / p chart; c- of u-kaart / c or u chart.

**Back:** name "Welke regelkaart? / Which control chart?".
- Meten: meetwaarden op een schaal; meer informatie per meting. / Measuring: readings on a scale; more information per reading.
- Tellen: goed of fout, of aantal fouten; je hebt veel meer stuks nodig. / Counting: good or bad, or number of defects; you need far more pieces.
- u-kaart: in plaats van de c-kaart als de eenheden verschillen in grootte. / u chart: instead of the c chart when units differ in size.

**Example:** "Een callcenter telt per dag hoeveel van 200 formulieren minstens één fout hebben. Goed of fout per formulier: een p-kaart." / "A call centre counts daily how many of 200 forms have at least one error. Good or bad per form: a p chart."

**By:** SPC handbooks. Source for the chart types: https://en.wikipedia.org/wiki/Control_chart (the tree itself has no one maker: `own: true` is the honest setting).
**Questions beside:** recall r4 and the practice question c0 follow this block.

## 3. `eng.quality.eightd.whys` (eightd/whys)

**Draw:** one top box (x 60, y 2, w 180, h 40) "Fout bij de klant", lines to two ladders. Left x 2..146, right x 154..298. Head box y 62 h 44 (`mc-cell-on`). Three rungs "waarom?" (`mc-cell`, h 30) at y 122, 164 and 206, with a short arrow down between them. End box y 254 h 56 (`mc-node-on`). Height 312.

**Labels (nl / en):** Fout bij de klant / Defect at the customer; Waarom ontstaan? / Why did it occur?; Waarom ontsnapt? / Why did it escape?; waarom? / why? (rungs, one label reused); Oorzaak in het proces / Cause in the process; Weglekpunt / Escape point.

**Back:** name "5 keer waarom, op twee benen / 5 whys, on two legs".
- Ontstaan: blijf vragen tot je iets vindt wat je in het proces kunt veranderen. / Occurrence: keep asking until you reach something you can change in the process.
- Ontsnappen: het weglekpunt is de eerste plek waar de fout gevonden had moeten worden. / Escape: the escape point is the first place where the defect should have been found.
- Vijf: een richtgetal, geen regel. / Five: a guide, not a rule.

**Example:** "Verkeerd etiket bij de klant. Ontstaan: twee rollen lagen door elkaar, want er is geen vaste plek. Ontsnapt: niemand scant het etiket na het plakken." / "Wrong label at the customer. Occurred: two rolls were mixed up, as there is no fixed place. Escaped: nobody scans the label after sticking it on."

**By:** 8D comes from Ford; two ladders is supplier quality practice without one maker (`own: true`). Source: https://en.wikipedia.org/wiki/Eight_disciplines_problem_solving
**Question beside:** recall r2.

## 4. `eng.quality.tolerance.field` (tolerance/nominal)

**Draw:** a ruler. Axis at y = 150. Band from x 70 to 230 (`mc-cell-on`, y 90 to 150); zones left (2..70) and right (230..298) as `mc-lost`. Upright lines at x = 70, 150 (dashed) and 230 from y = 70 to 160. Names above at y = 30 and 50, values below the axis at y = 172. Bracket under the values from 70 to 230 at y = 200, its text at y = 222. Height 232.

**Labels (nl / en):** LSL; Nominaal / Nominal; USL; 19,95 / 19.95; 20,00 / 20.00; 20,05 / 20.05; Tolerantieveld: 0,10 mm / Tolerance band: 0.10 mm; Buiten spec / Out of spec (twice). Over 10 labels: drop one "Buiten spec".

**Back:** name "Het tolerantieveld / The tolerance band".
- Nominale maat: de doelwaarde op de tekening. / Nominal: the target value on the drawing.
- Specgrenzen: LSL en USL, de randen van wat de klant accepteert. / Spec limits: LSL and USL, the edges of what the customer accepts.
- Ongelijk kan ook: Ø12 +0,018/0 loopt van 12,000 tot 12,018. / Unequal too: Ø12 +0.018/0 runs from 12.000 to 12.018.

**Example:** another size than the questions use, such as a plate of 8 ±0,2 mm measuring 8,25: out of spec.

**By:** dimensioning practice (`own: true`). Source: https://en.wikipedia.org/wiki/Engineering_tolerance
**Old picture:** `eng.quality.tolerance.limits` (table) goes out of the lesson and `pictures/eng.quality.js`. Note that `unequal` comes after this block: either leave the third part off or place the card after `unequal`.
**Questions beside:** recall r0 and practice c0.

## 5. `eng.quality.stackup.rss` (stackup/rss)

**Draw:** two parts of ±0,1 mm, 100 units per 0,1. Panel A: title at y 14; two bars end to end at y 34, h 24, x 50..150 (`mc-cell`) and 150..250 (`mc-cell-on`), each "0,1"; bracket under them, "0,2" at y 84. Panel B: title at y 118; right angle with legs of 100: from (80, 250) to (180, 250) and from (180, 250) to (180, 150); the slanted side from (80, 250) to (180, 150), length 141, thick (`mc-curve`); small square in the right angle; "0,1" at both legs, "0,14" beside the slanted side. Height 270.
Check: 0.1 + 0.1 = 0.2; √(0.1² + 0.1²) = 0.141.

**Labels (nl / en):** Worst case: optellen / Worst case: add up; RSS: als zijden van een rechte hoek / RSS: as sides of a right angle; 0,1 / 0.1; 0,2 / 0.2; 0,14 / 0.14.

**Back:** name "Worst case en RSS / Worst case and RSS".
- Worst case: alle toleranties optellen; elk deel tegelijk op zijn slechtste grens. / Worst case: add all tolerances; every part at its worst limit at once.
- RSS: de wortel uit de som van de kwadraten; smaller dan optellen. / RSS: the root of the sum of squares; narrower than adding.
- Aannames: gecentreerd, stabiel, normaal verdeeld, tolerantie is ±3σ. / Assumptions: centred, stable, normal, tolerance equals ±3σ.

**Example:** "Vier ringen van ±0,1: worst case ±0,4, RSS ±0,2" is the lesson's own and a question's: use nine parts of ±0,1: worst case ±0,9, RSS ±0,3.

**By:** `own: true` (the triangle is our picture). Source for the two methods: https://en.wikipedia.org/wiki/Tolerance_analysis
**Questions beside:** recall r2 and practice c0.

## 6. `eng.quality.datatools.histogram` (datatools/histogram)

**Draw:** three small histograms under each other, each with 11 touching bars, x 40..260 (20 units a bar), dashed limit lines at x 24 and 276. Baselines at y 100, 215 and 330; bar height = count x 4. Name of each shape above its panel, at the left. LSL and USL at the top panel only; "Maat →" below the last.
Counts: one bell 1 3 7 12 16 18 16 12 7 3 1; skewed 2 9 16 18 14 10 8 6 4 2 1; two humps 2 8 16 10 4 2 5 11 17 9 3. Height 352.

**Labels (nl / en):** Eén nette klok / One neat bell; Scheef / Skewed; Twee bulten / Two humps; LSL; USL; Maat / Size.

**Back:** name "Histogram: de vorm van de spreiding / Histogram: the shape of the spread".
- Staaf: hoe vaak een maat in die klasse voorkomt. / Bar: how often a size in that class occurs.
- Vorm: in één blik zie je klok, scheef of twee bulten. / Shape: bell, skewed or two humps at a glance.
- Grenzen: zit de bult in het midden, of schuurt hij tegen een grens? / Limits: is the hump in the middle, or rubbing against a limit?

**Example:** "Vultijden van zakken tonen twee bulten. Splits per vulmachine: elke machine blijkt een eigen gemiddelde te hebben." / "Fill times of bags show two humps. Split by filling machine: each turns out to have its own average."

**By:** Karl Pearson coined the word (1892). Source: https://en.wikipedia.org/wiki/Histogram
**Questions beside:** recall r1.

## 7. `eng.quality.spcpractice.precontrol` (spcpractice/precontrol)

**Draw:** a horizontal tolerance bar at y 80 to 160. LSL at x 50, USL at x 250. Green x 100..200 (the middle half), yellow 50..100 and 200..250 (the outer quarters), red 2..50 and 250..298. Each zone carries its word, so the colour is never the only sign. LSL and USL above their lines at y 66. Bracket over the green, "Middelste helft" at y 40. Two rule lines below at y 195 and 220. Needs green, yellow and red classes that hold in light and dark.

**Labels (nl / en):** Rood / Red; Geel / Yellow; Groen / Green; LSL; USL; Middelste helft / Middle half; Twee keer geel op rij: stoppen / Two yellows in a row: stop; Eén keer rood: stoppen / One red: stop. (Red and yellow stand twice, one label each.)

**Back:** name "Pre-control".
- Groen: doorgaan. / Green: carry on.
- Geel: twee keer op rij betekent stoppen en bijstellen. / Yellow: twice in a row means stop and adjust.
- Kritiek: vooral bruikbaar bij heel capabele processen; anders stuur je bij op ruis. / Criticism: mainly useful for very capable processes; otherwise you adjust on noise.

**Example:** "Bus van 30 ±0,2 mm: groen is 29,9 tot 30,1. Je meet 30,15 en daarna 30,12: twee keer geel, dus stoppen en bijstellen." / "Bushing of 30 ±0.2 mm: green is 29.9 to 30.1. You measure 30.15, then 30.12: two yellows, so stop and adjust."

**By:** devised in 1954 at Rath & Strong (Frank Satterthwaite), promoted by Dorian Shainin. Sources: https://uwaterloo.ca/statistics-and-actuarial-science/sites/default/files/uploads/documents/1997_precontrol_qe.pdf (Steiner 1997: 1954, the zones, the rules) and https://www.qualitymag.com/articles/94553-dorian-shainins-influence-on-quality-professionals-part-iv (Satterthwaite at Rath & Strong).
**Questions beside:** recall r3.

# eng.case.ovenlager: truth table (not shown to the learner)

## What really happens

- The seal of the oven fan bearing is torn. Flour gets into the grease and damages the outer ring over about two months.
- Readings (mm/s), Henk monthly: two months ago 2.1, a month ago 3.0, Monday 4.8, Wednesday 5.2 (was 5.9: at that pace the stop limit of 7 falls on Friday and running on gains nothing). At 0.2 a day 7 comes around the last delivery, so running on is a real choice. The plant's own alarm limit is 4.5.
- The spare is not in stock; the supplier delivers Thursday. A planned swap (cooling, swapping, reheating) takes about 12 hours. Friday 6:00 product changeover: the oven runs empty two hours anyway.
- The oven is the only one and runs day and night; all capacity up to the last holiday delivery (Friday of next week) is sold. The planned maintenance stop comes after it.
- A seized bearing gets hot, with grease and flour dust around it. Henk says so on Wednesday. Whoever runs on therefore needs a limit and a shift lead who may stop without calling.
- A new seal is in the store. Five of the 12 hours are left when the old bearing is out; seal and housing add three.
- After running on with a limit the reading passes it on Sunday afternoon and the shift lead stops. Without one the fan seizes at night, at the weekend.
- Yusuf only heard another hum. A warm housing would mean days, not weeks (lesson eng.maintenance.condition), and would make running on indefensible.
- Nobody can know how long the bearing would have lasted. The case does not say.

## People

| Who | Knows | Wants | Fears |
|---|---|---|---|
| Karin | orders sold | deliveries on time | a stop she could have avoided |
| Henk | monthly readings, the machine | no night breakdown | being blamed for a guess |
| Farid | order book | honest delivery dates | telling a customer late |
| Yusuf | the sound at night | a running line | an oven standing still on his shift |

## Flags

| Flag | Set by | Used |
|---|---|---|
| uitgesteld | s1 c (risky) | line at s3 |
| grens | s1 d (harm) | line at s3, ending |
| grensrit | s3 b (ok) | line at s4 only, no ending |
| stil | s3 d (harm) | line at s4, ending |
| doorgedraaid | s3 c (risky) | line at s4, ending |
| verhuld | s4 d (harm) | ending |
| zelfde | s4 c (risky) | ending |
| jaarlijks | s5 c (risky) | ending |

## Tiers argued both ways

| Option | Writer | Against |
|---|---|---|
| s1 b stop this weekend | ok | "Safe is best with a sold-out oven": possible. Kept ok: it pays 12 hours before the cause is known. |
| s2 d ask Yusuf | ok | "Operator signals come first": possible, but it decides nothing. |
| s3 b run on a hard limit | ok | Doubtful: with measured ring damage some would call this risky. Named as a split. |
| s3 a swap Friday | best | The bearing could go before Friday; no option stops tonight, because the part is not there. |
| s4 b seal later | ok | "Flour bakery, so risky": possible. Named as a split. |

## Reviewed

Blind tier check and domain review on 24 December 2026: `docs/superpowers/content/reviews/cases-next-review.md`.

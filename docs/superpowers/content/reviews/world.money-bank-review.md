# Review: practice-test bank world.money (and the debt questions)

23 December 2026. Reviewer did not write the bank. Files: `drafts/world.money/bank.*`, `debt.nl.js`, `debt.en.js`.

## Blind solve

Questions and shuffled options were printed by a script without key, explanation, hint or lintOk, and solved before the files were opened.

| Set | Dutch | English |
|---|---|---|
| Bank (44) | 44/44 | 44/44 |
| Debt topic (38: 4 pre, 26 recall, 8 practice) | 38/38 | 38/38 |

Limits: before the script, the first 40 lines of `bank.nl.js` had been printed, which showed b1 and b2 (with key) and the start of b3, so those three were not blind. English came after Dutch and is not independent of it. A full score by a model says the keys are defensible, not that the items are hard enough for a learner.

Hesitations: b4 (CPI or HICP: a real second reading), b9 (the euro option depends on where the firm sells), debt L4 select-all ("opponents" of what), all repaired. debt "moving old entitlements" in English: "conversion" is accepted, no change.

## Changed

| Id | Change | Reason |
|---|---|---|
| b4 | "CPI van het CBS" in the stem | The HICP leaves out owner-occupied housing, so the key held only for the CPI |
| b9 | Firm sells mainly in the Netherlands; key says "often do borrow" | Euro option was defensible for an exporter; the key assumed customers borrow |
| b10 | First-time buyer replaced by an agency worker in construction; distractors sharpened | Key repeated the lesson's "firms, home buyers, state" |
| b12 (en) | "percent" | Spelled two ways in the bank |
| b31 | Key and why now say the model hit all imports with tariffs, subsidies and sourcing limits | "Brought all imports home" is not what the OECD modelled |
| b33 | Why names that the balance counts jobs from all US exports | The balance is not about exports to China only |
| b35 | Police and cook replaced by fire brigade and painter | Both were the lesson's own examples |
| b41 | Key "still almost one vacancy per unemployed person" | "Many per seeker" had no yardstick |
| b43 | New options (sleep, raw materials elsewhere, water for later; turnover, diesel) | Near copy of the lesson's recall question on dirty air, traffic and distribution |
| b44 | Alphabetical order replaced by "a target per figure" | Joke-like distractor |
| debt L4 select-all | "Opponents of own choice" | Opponents of what was open |
| debt L1 and L4 select-all | Wrong options spread between the right ones | Validator: right options stood first |

## Length and tells

Right option is longest in 6 and shortest in 5 to 7 of 30 single-answer and best items, with small differences. The eight `lintOk` items were checked by hand (no option more than about 1.3 times the next; b44 nl key 6 characters longer than the rest). Remaining tell: in b11, b22, b33 and b37 the measured, hedged answer is the key, so a careful reader can lean on that.

## Facts

Opened 23 December 2026, all chart values equal to the source: Eurostat `prc_hicp_aind` (updated 6 Feb 2026), `gov_10dd_edpt1` B9 and GD (21 Oct 2026), `irt_lt_mcby_a` (25 Feb 2026), `nama_10_gdp` and `nama_10_pc` (23 Dec 2026; per head 2024 and 2025 provisional). Axis, unit and period match. Debt rose in every year 2020 to 2025 (b16).

- CBS, imputed rent in the CPI, not in the HICP: https://www.cbs.nl/nl-nl/nieuws/2026/03/inflatie-3-3-procent-in-2025/prijsontwikkeling-van-huisvesting-in-de-cpi (through search)
- CBS, market sector leaves out government, education, care, mining, finance, real estate: https://www.cbs.nl/nl-nl/longread/de-nederlandse-economie/2023/methodologische-achtergronden-van-de-arbeidsinkomensquote
- OECD Supply Chain Resilience Review 2025 (trade -18% or more, GDP -5% or more, 25% tariff on all imports in the scenario): https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/06/oecd-supply-chain-resilience-review_9930d256/94e3a8ea-en.pdf
- Feenstra, Ma, Xu (net -0.2 to -0.3 million to 2007, roughly balanced to 2011): https://conference.nber.org/conf_papers/f100632.pdf
- ECB blog 1 Sept 2026 (supply first, demand more later): https://www.ecb.europa.eu/press/blog/date/2026/html/ecb.blog20260901~8d48e51f14.en.html
- ECB transmission (long and uncertain lags): https://www.ecb.europa.eu/mopo/intro/transmission/html/index.en.html

The other facts behind the debt questions were not opened again.

## Checks (scratch copy, module wired in)

- Bank validator: 0 problems, 1 warning (no `num` item).
- Module validator: 2 problems, both the term "bbp"/"GDP" defined in `world.money.budget` and in `world.money.gdp`. A lesson matter between two topics, to settle when wiring.
- Lint on world.money: two findings left, both in debt lesson questions (loan r4 "nobody", burden r6 "echo", nl); none in the bank.

## Stays doubtful

- b20 tests the same idea as the debt recall on De Grauwe and Ji (panic), in another situation.
- b12 uses the lesson's own rate of 5 percent, so it is recall plus an addition.
- b25 and b35 are new cases of the same classification the lesson asks.
- b33: other research (Acemoglu and others) finds larger net losses; it was not opened, and the item claims nothing about it.

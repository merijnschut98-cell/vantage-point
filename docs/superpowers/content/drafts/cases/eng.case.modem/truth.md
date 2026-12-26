# eng.case.modem: truth table (not shown to the learner)

## What really happens

- A cardboard packaging plant. The folder gluer runs 5 of 8 hours per shift (average); the target is 6. Story starts Monday 9 March; the board meeting is Thursday 26 March; the consultant's project ends in June.
- The board decides on 45,000 euros for a new feeder; it wants to know whether the stops mainly start there.
- The supplier's box sits on the control system and has its own line out, around the firewall. Samira does not approve it as it is. An approved connection needs a firewall rule, a test and a stop of the line: Saturday 11 April.
- Operators can tally each stop in four boxes (feeder, glue, folding, other); writing sentences does not work.
- The maintenance log holds only 11 calls in a month.
- On the 26th the tally sheets point to the feeder; the board says yes if the machine figures show the same. Without tallies the decision is put off, or taken on 23 April.
- From Monday 16 to Wednesday 25 March: eight working days of tallying.

## People

| Who | Knows | Wants | Fears |
|---|---|---|---|
| Mark | the line, the meeting date | figures on the 26th | an empty slide |
| Samira | the network | to know what is connected | an open road nobody watches |
| Kevin | his box | it fitted and working | call-outs |
| Femke | where the machine stops | to run, not to write | paperwork |

## Flags

| Flag | Set by | Used |
|---|---|---|
| kastje | s1 b (harm) | line at s2 and s3, ending |
| later | s3 b (ok) | line at s4 and s5 |
| geturfd | s3 d (best) | line at s4 and s5 |
| omweg | s3 a (risky) | line at s4 and s5, ending |
| stiekem | s3 c (harm) | line at s4 and s5, ending |
| zelf | s4 c (risky) | ending |
| alleen | s4 d (risky) | ending |
| open | s5 c (harm) | ending |
| bellen | s5 d (risky) | ending |

s1 d (read the manual yourself) is risky without an ending: it loses a few days and Samira still has to judge it.

## Tiers and reasons

| Option | Tier | Reason in one line |
|---|---|---|
| s1 c Samira looks first | best | her network, an hour, may be allowed under conditions |
| s1 a no, official route | ok | safe, but decided before anyone looked; right if such boxes were turned down before |
| s1 d read the manual | risky | the person who can judge is not told |
| s1 b trial, tell Samira later | harm | unknown device on the control system |
| s2 b what does the board decide | best | can sink "we need machine data" |
| s2 d can operators tally | best | can sink "only a box is in time" |
| s2 a maintenance calls | ok | shows the log is thin |
| s2 e what the approved route takes | ok | Samira is already on it; does not say whether the data is needed |
| s2 c price and trial length | risky | says nothing about what it may do |
| s3 d tally until the 26th | best | in time, no connection; wins while tallying works |
| s3 b move the decision | ok | right if nothing can be counted by hand |
| s3 a go to the IT manager | risky | over Samira's head |
| s3 c box by day only | harm | a rejected connection switched on |
| s4 b maintenance signs for the connection, Samira for the network | best | one name to call, and it stays |
| s4 a Mark owns it | ok | right if maintenance has nobody |
| s4 c yourself until June | risky | nobody else learns it |
| s4 d all with Samira | risky | no user-owner |
| s5 a per fault, on and off | best | help stays fast, door only open while watched |
| s5 b no remote access | ok | right if faults for Kevin are rare |
| s5 d changes by phone | risky | unrecorded changes |
| s5 c standing login | harm | open door |

## Tiers argued both ways

| Option | Writer | Against |
|---|---|---|
| s1 a say no at once | ok | An OT purist calls it best. Named as a split. |
| s3 b move the decision | ok | 45,000 euros on eight days of tallies is thin; named as a split. |
| s5 b no remote access | ok | Safest of all; could be best in a plant with high security demands. |
| s5 d by phone | risky | Common in practice and fine if every change is recorded; the text says it is told, not recorded. |

## Not yet done

Reviewed on 24 December 2026 (`docs/superpowers/content/reviews/cases-next4-review.md`). Nobody who runs OT has read it. Story data without a source: all figures, dates, the 45,000 euros, the price of the box.

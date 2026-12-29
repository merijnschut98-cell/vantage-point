# clash-eng2: does a lesson say the same thing everywhere? (24 Dec 2026)

Read per module: every lesson, its questions and the practice test bank in Dutch as one piece; the English was compared by script (same numbers, same right answers in the same place, same structure) and read by eye at each place that was changed or suspect. Every calculation was redone.

Kinds: 1 two places differ; 2 a sum that does not add up; 3 an explanation that fits another question or points to a place; 4 a right answer the lesson does not support; 5 nl and en differ.

| Place | Text 1 | Text 2 | Kind | Done or left |
|---|---|---|---|---|
| **eng.switchgear** | | | | |
| devices, disconnector (safety) | Text and film: the interlock blocks earthing a cable that is still live | earthing: the interlock only requires the cable switch to be open, and an earthing switch can be closed onto a live cable | 1 | Done in the explanation, nl and en: an interlock sees only its own switch, so test first. Left: the text and the film (captions 45 and 46) still say it, because the film uses the sentence |
| safety, rule 3 | Tester checked on a known source just before | earthing and bank b34: checked before and after | 1 | Done, nl and en: before and after |
| ratings, example | "All four values lie above the load" | Three of the four belong to the short circuit, not the load | 1 | Done, nl and en |
| faultlevel, example | 19.2 kA is an upper limit, because the HV grid adds impedance | shortcircuit: 19.7 kA for the same transformer, with the grid and the voltage factor 1.1 | 1 | Done, nl and en: a quick estimate, not an upper limit |
| **eng.transformers** | | | | |
| faults, example | Switches open, open point closed: everyone has power | Bank b24 and switchgear: the substation breaker also has to be closed again | 1, 4 | Done in the example, nl and en. The lesson text (at the word limit) still leaves it out |
| station, model answer | The peak per home "roughly doubles" | 1.5 to 2 kVA per home, and 220 homes come to 550 kVA, so 2.5 kVA | 2 | Done, nl and en: rises to about 2.5 kVA |
| principle, recall 5 | Option: the core loses no energy when nobody uses power | English explanation talked about the rating in kVA; the Dutch one about the iron core and the night | 3, 5 | Done in English |
| bank b19 | Options are shuffled on screen | "the mistake in the third option" (it was the second) | 3 | Done, nl and en: named by content |
| bank b30 | Option: add 30 A, there is always margin in the table | "ignores the age of the cable" | 3 | Done, nl and en: a margin nobody has calculated |
| bank b13 | "topoliertemperaturen" | "topolietemperatuur" in the lesson | 1 | Done |
| diagnostics, recall 5 | Order: disconnect the cable from the ring main unit, then call the control room | The lesson only says: call before the test voltage | 4 | Left: the lesson does not say who allows the disconnecting |
| **eng.gridbasics** | nothing found | | | |
| **eng.gridops** | | | | |
| promise, example | 40 percent of the promised dates are met | "a promise you almost never keep" | 1 | Done: "usually do not keep" |
| fieldlean, quote | "half acht" (7:30) | "half seven" (6:30) | 5 | Done in English: half past seven |
| cmbasics, text and recall 2 | "Most companies do not take part themselves but through a CSP" | gridplanning, flex: a CSP is mandatory for redispatch | 1 | Done, nl and en: bidding only goes through a recognised CSP (source: RVO) |
| bank b37 | The question names no percentage of delivery | The explanation counted with 80% | 3 | Done, nl and en: "keeps delivering only a part" |
| **eng.gridplanning** | | | | |
| demand, situation | "Three extra distribution substations" | 6.8 MVA extra with stations of 630 kVA | 2 | Done, nl and en: eleven |
| riskdesign, example | Not building is weighed as a normal option | n1 and bank: the law requires N-1 here | 1, 4 | Done, nl and en: not building needs an exemption from the ACM |
| bank b17, b33, b39 (nl) | firm, clipping, versterking, disconteringsvoet, break-evenjaar | Lesson: vast, aftoppen, verzwaring, discontovoet, omslagjaar | 1 | Done |
| **eng.ot** | no contradiction; three language slips in patching (nl) | | | Done |
| **eng.cyber** | | | | |
| zones, example (safety) | "Cooling with safety system" is one zone, seven zones and six conduits | Text and pre-question: a safety system gets its own zone | 1, 4 | Done, nl and en: eight zones, seven conduits |
| reporting, model answer | The 24 hours run "since IT got the suspicion" | Text, example and recall 2: from the moment you are aware that it is significant | 1, 4 | Done, nl and en |
| seclevels, nis2, prepare (nl) | "het HMI", "een puur IT-aanpak", "herstelsoefening" | "de HMI" elsewhere | 1 | Done |
| **eng.industry40** | | | | |
| dqrules, recall | The question gives no percentages | The explanation used "the 90% of the weakest check" as if given | 3 | Done, nl and en: introduced as an example |
| bank b6 | Option: extend the list of reason codes | Explanation rejected "a faster counter", which is no option | 3 | Done, nl and en |
| **eng.itbasics** | | | | |
| vlan, rule request | Rule from 10.20.8.20 to 10.20.8.12, port 1433 | Example: one subnet per VLAN, and no rule needed inside a VLAN | 1, 4 | Done, nl and en: from the terminal 10.20.5.40. The intro film shows other addresses and stays |
| integration, recall | 600 pieces are booked as 600 boxes | Explanation: "booking boxes as pieces gives too many" | 3 | Done, nl and en: pieces as boxes |
| backup, text | "The answer is your real RTO" | RTO is the agreed maximum; the questions say real recovery time | 1 | Done, nl and en |
| bank b17 | Tape from Friday, attack on Wednesday night | "The tape is a week old" | 2 | Done, nl and en: about five days |

## Sources (opened 24 Dec 2026)

- Five safety rules, order and testing: https://www.ifixit.com/Wiki/The_5_Safety_Rules_of_Electrical_Engineering
- Ring main unit interlocks: https://www.manualslib.com/manual/3340919/Eaton-Rvac.html?page=23 and https://www.lucyelectric.com/app/uploads/2025/07/Operation-and-Maintenance-Manual-1.pdf
- N-1 and exemption: https://www.acm.nl/nl/node/23052 (the link given here first, node 24620, is a page about compensation for outages)
- CSP mandatory for redispatch: https://www.rvo.nl/onderwerpen/netcongestie/flexibel-contract

## Review and safety correction (24 Dec 2026)

**Interlock.** The two rows "Left" above are done: text, simpler text, term, explanation, the earthing and installations lessons, the film page and its narration say that an interlock does not measure voltage and that you always test first. No question or bank item said the old thing. The old MP4 does, so the film left `manifest.json` (and its captions and poster left the SHELL): the lesson plays the corrected HTML film. Film id is in `tests/fixtures/render-pending.json`.

- Source: "Cable can still be LIVE even when switching indicator shows the switch gear in each the positions OFF and EARTH ON" (one type of ring main unit with a possible defect), https://gov.uk/government/publications/potential-failure-of-high-voltage-hv-11kv-switchgear-schneider-electric-merlin-gerin-ringmaster-rn2c-re2c-and-rn6c-ring-main-units
- Selector works on switch position (off and earth), with a separate voltage indicator on the cable bushings: ABB SafeLink manual, https://library.e.abb.com/public/aebf4ca4ed987a64c1257575002da4f2/SafeLink%20Manual%202009%20Rev%20E.pdf
- Order, testing before earthing (NEN 3840 6.2.3 and 6.2.4), as quoted by Rijkswaterstaat: https://www.tenderned.nl/papi/tenderned-rs-tns/v2/publicaties/251079/documenten/7518268/content

New video (nl 5,909 frames, en 6,014; about 20 minutes at the measured 10 frames a second):

    node films/_kit/narrate.mjs eng.switchgear.devices --lang nl,en
    node films/_kit/render.mjs eng.switchgear.devices --lang nl,en

Then, in the same commit: remove the id from `render-pending.json` and put the two VTTs and the poster back in the SHELL.

**Transformers.** Diagnostics: the installatieverantwoordelijke (IV) gives permission to start work on the installation (same Rijkswaterstaat document, 8.102 and 8.102.6; within the crew the WV releases the work). The bedieningsdeskundige (NEN 3840 3.2.203) is responsible for switching from one central point, not for this permission. Recall 5 starts with the permission. Faults: the substation breaker is back in the text, "faster where switching is remote" went out; recall 4 and bank b24 follow.

**Other repairs.** Sums redone and right: 14.4, 19.2, 38.5 and 36 kA; 550 kVA; 11 stations; 8 zones and 7 conduits; 81%; five days. Changed after review:

- safety, example: the tester was proven only before; now before and after.
- gridops bank b31: the explanation still suggested that some businesses can bid without a CSP.
- gridplanning, riskdesign: "not building needs an exemption" clashed with the middle routes named just before it; now "leaving the shortfall in place".

Sources: early warning within 24 hours after becoming aware, https://cms.law/en/nld/publication/meldplicht-onder-de-cyberbeveiligingswet; CSP mandatory for redispatch, the RVO page above; separate safety related assets (IEC 62443-3-2, ZCR 3.3), https://www.isa.org/getmedia/4cfc5f8a-1f19-4e97-9382-c7d46e3b04a5/isa-62443-3-2-toc.pdf. Tester before and after: the iFixit page above says so (reopened); EN 50110 itself is behind a paywall and was not read.

Left: the film eng.switchgear.fiverules says the tester is proven just before, without "and after": true but incomplete, for its next render.

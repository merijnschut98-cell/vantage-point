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
| patchlevel, zones, incident (nl) | "het HMI", "een puur IT-aanpak", "herstelsoefening" | "de HMI" elsewhere | 1 | Done |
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
- N-1 and exemption: https://www.acm.nl/nl/node/24620
- CSP mandatory for redispatch: https://www.rvo.nl/onderwerpen/netcongestie/flexibel-contract

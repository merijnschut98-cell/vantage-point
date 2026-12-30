# Model ledger

One line per finished subagent, added by the integrator. Rules and the table to adjust: `2026-11-14-model-routing.md`. Review after about 30 lines.

Outcome: accepted (merged as delivered), sent back N times, redone.

| Date | Task | Model | Tool uses | Duration | Tokens | Outcome |
|---|---|---|---|---|---|---|
| 14 Nov | Fetch Anthropic subagent docs | haiku | 3 | 26 s | 27,020 | accepted, but its summary said a section was missing; its report quoted the verbatim page, which was right |
| 14 Nov | Fetch model-per-role guide | haiku | 2 | 21 s | 23,461 | accepted |
| 14 Nov | Fetch review-cost data (Mesa, Arize) | haiku | 3 | 18 s | 28,102 | accepted |
| 14 Nov | Projects map: model and drawing (v17 task 3) | sonnet (inherited from the session, no explicit parameter) | 46 | 7 min | 174,853 | accepted as delivered; merged v250 |
| 14 Nov | Review pilot module intro pm.plan.intro | sonnet (inherited) | 101 | 20 min | 235,983 | accepted; found a broken sw.js and a generic room, so an improvement round followed |
| 14 Nov | Pilot module intro pm.plan.intro, second segment after a resume | unknown (resumed with SendMessage, no model parameter) | 58 | 12 min | 324,052 | sent back once by its review (room, kit checks) |
| 14 Nov | Review forecast film, second segment after a resume | unknown (resumed) | 26 | 7 min | 221,563 | accepted; merged v249 |
| 14 Nov | Build module screen (v17 task 6) | sonnet (inherited) | 85 | 39 min | 202,161 | in review (opus); e2e only partly verified by the author |
| 14 Nov | Render PM-9: migration and forecast (resumed) | unknown (resumed) | 52 | 59 min | 128,009 | accepted; merged v252, two narration lines split |
| 14 Nov | Improve pilot intro: room, kit, shared map scene | sonnet (inherited) | 103 | 25 min | 382,415 | sent back once: its review found label widths guessed, silent map failures |
| 14 Nov | Review improved pilot intro and kit | opus | 110 | 24 min | 274,803 | accepted with six kit fixes and a trim; merged v253 |
| 14 Nov | Film length review pm1 (11 films, dossiers lacked example answers) | sonnet | 14 | 4 min | 189,991 | accepted |
| 14 Nov | Film length review one1 (13 films, same dossier gap) | sonnet | 17 | 2 min | 166,590 | accepted |
| 14 Nov | Film length review one2 (12 films, same dossier gap) | sonnet | 12 | 3 min | 165,007 | accepted |
| 14 Nov | Film length review two1 (11 films) | sonnet | 15 | 3 min | 185,212 | accepted; re-checked after the dossier fix, no verdict changed |
| 14 Nov | Film length review two2 (10 films) | sonnet | 15 | 2 min | 174,105 | accepted |
| 14 Nov | Review module screen (v17 task 6) | opus | 75+ (report lost in a container restart, read back from its log) | about 20 min+ | 181,396+ | accepted with three navigation fixes; merged v254 |
| 14 Nov | Film length review many1, many2, many3 (40 films) | sonnet | 19, 19, 17 | 5, 4, 3 min | 254,407, 243,647, 214,224 | accepted |
| 14 Nov | Trim four films (Task 18) | sonnet | 78 | 14 min | 258,725 | accepted with three small fixes by its review |
| 14 Nov | Review four trimmed films | sonnet | 82 | 8 min | 258,354 | accepted; found a TPM over-claim, a confusing fuse drawing, a broken fiverules assert |
| 14 Nov | Render PM-10: pm.plan.intro | sonnet | 70 | 23 min | 129,634 | accepted; no pipeline change needed; merged v255 |
| 14 Nov | Build: back to module screen after a lesson (6b) | sonnet | 18 | 3 min | 120,151 | sent back once: its review added the missing red runs and fixed the subject choice; merged v257 |
| 14 Nov | Build field film 1 pm.field.lifecycle and field kit | opus | 156 | 34 min | 421,376 | accepted with fixes by its review; merged v256 |
| 14 Nov | Review field film 1 and field kit | opus | 110 | 22 min | 268,193 | accepted; fixed a kit rule that would have blocked 6 of 11 module titles |
| 14 Nov | Review: back to module screen (6b) | opus | n/a | n/a | n/a | accepted with one fix, wiring tests and e2e steps through real buttons |
| 14 Nov | Render PM-12: pm.field.lifecycle | sonnet | n/a | n/a | n/a | accepted; one narration line padded with 'itself/zelf' to fix a cue; merged v258 |
| 14 Nov | Render PM-11: four trimmed films | sonnet | n/a | n/a | n/a | accepted; ran two renders at once and one overwrote a manifest entry, which it rebuilt (sizes verified); merged v259 |
| 14 Nov | Build: Projects map on subject home (Task 7) | sonnet | n/a | n/a | n/a | accepted with fixes by two opus review runs; merged v262 |
| 14 Nov | Build: calmer speaking home (Task 12 part 1) | sonnet | 21 | 4 min | 127,489 | accepted with fixes by two opus review runs; merged v260 |
| 14 Nov | Kit: short films (Task 4a) | sonnet | 29 | 4 min | 118,631 | accepted with one fix by its review |
| 14 Nov | Review: short films (4a) | opus | 47 | 11 min | 146,005 | accepted; found the video floor too high for the Dutch voice; ran a 30 s film through the real guard |
| 14 Nov | Add tool names to the two overview films | sonnet | 94 | 14 min | 248,878 | accepted with changes by its review (an Expert term swapped, lists of three cut to two) |
| 14 Nov | Review: Projects map on home (first run) | opus | n/a | 53 min | n/a | stopped by an accidental interruption after committing two fixes; finished by a fresh opus agent |
| 14 Nov | Review: calmer speaking home (first run) | opus | 77 | 48 min | 167,331 | stopped by an accidental interruption after committing fixes; finished by a fresh opus agent |
| 14 Nov | Review: tool names in two films (first run) | sonnet | n/a | 10 min | n/a | stopped by an accidental interruption; restarted fresh on sonnet |
| 14 Nov | Review: tool names in two films (restart) | sonnet | n/a | n/a | n/a | accepted; merged into the render branch |
| 14 Nov | Review: calmer speaking home (finish) | opus | n/a | n/a | n/a | accepted; one test gap closed; found a leftover test server serving an old worktree |
| 14 Nov | Build field film 2 pm.field.people | sonnet | 90 | 14 min | 264,708 | accepted with fixes by its review (three non-tools replaced); merged v261 |
| 14 Nov | Review field film 2 | sonnet | n/a | n/a | n/a | accepted |
| 14 Nov | Review: Projects map on home (finish) | opus | 98 | 45 min | 204,881 | accepted; fixed the field film fallback; found that the two rendered videos need a re-render (dark theme, low label contrast); merged v262 |
| 14 Nov | Build field film 3 pm.field.portfolio | sonnet | 89 | 12 min | 290,551 | accepted with fixes by its review; merged v263 |
| 14 Nov | Build: Andon visible (Task 8) | sonnet | 44 | 6 min | 152,599 | accepted with fixes by its review; merged v266 |
| 14 Nov | Review field film 3 | sonnet | 77 | 12 min | 201,498 | accepted |
| 14 Nov | Build field film 4 pm.field.it | sonnet | 99 | 15 min | 349,413 | accepted with two cosmetic fixes; merged v264 |
| 14 Nov | Review field film 4 | sonnet | n/a | n/a | n/a | accepted |
| 14 Nov | Render PM-13: four overview films | sonnet | 66 | 89 min | 136,625 | accepted; every guard passed first time; merged v265 |
| 14 Nov | Review: Andon visible | opus | 91 | 47 min | 193,328 | accepted; added the start-screen greeting, fixed two guide lines on one screen, fixed two e2e steps for several field films |
| 14 Nov | DevOps pronunciation (Task 20) | sonnet | 38 | 6 min | 111,168 | accepted; no separate review (spoken text only, checked by the render's listen guard); merged v266 |
| 14 Nov | Build module intro pm.run.intro (Task 11) | sonnet | 144 | 23 min | 331,227 | accepted with fixes by its review (two tool picks, a map fade bug) |
| 14 Nov | Build module intro pm.intake.intro (Task 11) | sonnet | 150 | 27 min | 379,094 | in review (opus, kit: optional tileUnits; clashes with the run intro's TILE_UNITS 130) |
| 14 Nov | Review module intro pm.run.intro | opus | 76 | 17 min | 208,568 | accepted with four fixes; TILE_UNITS 130 measured safe; found the same map fade bug in the pilot |
| 14 Nov | Render PM-14: pipeline (DevOps voice) and pm.field.it | sonnet | 38 | 45 min | 118,124 | accepted; one narration line rewritten to remove a colon pause; merged v269 |
| 14 Nov | Review module intro pm.intake.intro | opus | 73 | 18 min | 222,687 | accepted with fixes (kit tileUnits hardened, two story reasons added); advised per-film tileUnits over a raised default |
| 14 Nov | Build module intro pm.close.intro (Task 11) | sonnet | 114 | 17 min | 339,315 | accepted with fixes by its review |
| 14 Nov | Build module intro pm.land.intro (Task 11) | sonnet | 147 | 25 min | 342,531 | accepted with fixes by its review |
| 14 Nov | Review module intro pm.close.intro | sonnet | 73 | 9 min | 220,029 | accepted with six small fixes (goal wording after the move, chip spacing, s7 trimmed to its captions) |
| 14 Nov | Review module intro pm.land.intro | sonnet | n/a (report read back from its log after a container restart) | n/a | n/a | accepted with four fixes (s7 to its captions, three SAY rules made unneeded by rewording) |
| 14 Nov | Render PM-15: intake, run and plan intros | sonnet | n/a (read back from its log) | n/a | n/a | accepted; every guard passed first time; disk ran full mid-batch; merged v271 |
| 14 Nov | Fix: subject map spilled out of its card | sonnet | n/a (read back) | n/a | n/a | accepted; cause a deliberate phone bleed in styles.css; labels smaller (7.6 px at 390), Merijn chose a phone layout next; merged v271 |
| 14 Nov | Render PM-16: land and close intros | sonnet | 38 | 30 min | 123,964 | accepted; every guard passed first time; merged v272 |
| 14 Nov | Build: phone layout for the subject map | sonnet | 68 | 18 min | 151,639 | sent back once by Merijn: two per row made the map 3.5 times taller; asked for three per row |
| 14 Nov | Build module intro pm.agile.intro (Task 11) | sonnet | 154 | 23 min | 387,975 | accepted with fixes by its review |
| 14 Nov | Review module intro pm.agile.intro | sonnet | n/a | n/a | n/a | accepted with two fixes (mindset tools from the Expert lesson replaced by the Agile Manifesto; level grid no longer repeats scene content) |
| 14 Nov | Fix: Pages deploy found no artifact (integrator) | opus (session) | n/a | n/a | n/a | build and deploy split into two jobs; v273 deployed |
| 14 Nov | Build: map phone layout, three per row | sonnet | 29 | 8 min | 121,683 | accepted with three fixes by its review |
| 14 Nov | Review: map phone layout | opus | n/a | n/a | n/a | accepted with three fixes (ResizeObserver loop error, observer leak, tap margin at 320); merged v275 |
| 14 Nov | Build module intro pm.devops.intro (Task 11) | sonnet | 104 | 20 min | 366,441 | accepted with fixes by its review (two non-tools replaced, s7 and length trimmed) |
| 14 Nov | Review module intro pm.devops.intro | sonnet | n/a | n/a | n/a | accepted with seven fixes; merged v276 |
| 14 Nov | Build module intro pm.scaled.intro (Task 11) | sonnet | 91 | 16 min | 336,195 | accepted with fixes by its review |
| 14 Nov | Review module intro pm.scaled.intro | sonnet | n/a | n/a | n/a | accepted with seven fixes (WSJF out of the scene, SAY rules 8 to 4, scales made visible); merged v277 |
| 14 Nov | Build module intro pm.itproject.intro (Task 11) | sonnet | 111 | 16 min | 341,975 | accepted with fixes by its review |
| 14 Nov | Review module intro pm.itproject.intro | sonnet | n/a | n/a | n/a | accepted with fixes (story aligned: bought package, our IT team builds on it; selection beat removed); merged v278 |
| 14 Nov | Render PM-17: agile and devops intros | sonnet | 37 | 33 min | 105,516 | accepted; every guard passed first time; found English IT words the Dutch voice blurs (Agile, Daily Scrum, WIP, feature flag); merged v280 |
| 14 Nov | Build module intro pm.stuck.intro (Task 11) | sonnet | 115 | 19 min | 357,493 | accepted with fixes by its review |
| 14 Nov | Audit: calculations at Basis (Task 21 step 1) | sonnet | 73 | 11 min | 333,217 | accepted; Merijn then withdrew the task (simple examples stay); report kept |
| 14 Nov | Review module intro pm.stuck.intro | sonnet | 63 | 8 min | 188,597 | accepted with fixes (two non-tools out, a reason for the team lead's resistance); merged v282 |
| 14 Nov | Build module intro pm.lead.intro (Task 11) | sonnet | 100 | 16 min | 329,090 | accepted with fixes by its review |
| 14 Nov | Review module intro pm.lead.intro | sonnet | 71 | 10 min | 205,834 | accepted with fixes (Cialdini principles out, stakeholder map in; Werkkennis tools moved to the grid); merged v284 |
| 14 Nov | Build: Andon recognisable (status light, name, bubble, introduction) | sonnet | 52 | 11 min | 162,655 | accepted with fixes by its review |
| 14 Nov | Review: Andon recognisable | opus | n/a | about 45 min | n/a | accepted with three fixes (intro swallowed by the sync redraw, true green from the brand's success colour, layout jump); merged v286 |
| 14 Nov | Research: two new Projects modules (Task 14 step 1) | sonnet | n/a | n/a | n/a | accepted; 12 MC decisions kept for Merijn's round the next day |
| 14 Nov | Task 22: English IT words in the Dutch voice | sonnet | 82 | 49 min | 198,550 | accepted; Agile, Daily Scrum, WIP, rollback, versiebeheer fixed; 13 rendered films need a re-render; merged v288 |
| 14 Nov | Render PM-18: stuck and lead intros | sonnet | 45 | 37 min | 108,839 | accepted; every guard passed first time; Redikal Kander and MORE PIES only roughly heard; merged v289 |
| 14 Nov | Build module intro pm.negotiate.intro (Task 11) | sonnet | 91 | 16 min | 325,762 | accepted with fixes by its review |
| 14 Nov | Review module intro pm.negotiate.intro | sonnet | n/a | n/a | n/a | accepted with fixes (a move and a repeated tool swapped, a reason for skipping the inspection); merged v290 |
| 14 Nov | Build module intro pm.outside.intro (Task 11) | sonnet | 114 | 15 min | 325,295 | accepted with fixes by its review |
| 14 Nov | Review module intro pm.outside.intro | sonnet | n/a | n/a | n/a | accepted with fixes (duplicate decision memo out, FAT given the switchboard as reason, map label workaround); merged v291 |
| 14 Nov | Build: UI round (goal line, map highlight, named step, quests, 320 px bar, breadth-first next step) | sonnet | 129 | 67 min | 259,640 | accepted with fixes by its review |
| 14 Nov | Review: UI round and breadth-first next step | opus | 134 | 42 min | 238,182 | accepted with seven fixes (module order after the road, lesson-end next agrees, no async name swap, goal line wording); merged v292 |
| 15 Nov | Task 17 design: complete films (inventory, split rule, kit check, batches) | opus | n/a | n/a | n/a | accepted; 64 films change (27 splits), about 138 renders; six MC decisions kept for Merijn's round |
| 15 Nov | Build module intro pm.portfolio.intro (Task 11) | sonnet | 120 | 20 min | 363,981 | accepted with fixes by its review |
| 15 Nov | Review module intro pm.portfolio.intro | sonnet | n/a | n/a | n/a | accepted with fixes (Werkkennis tools moved to the grid, Basis tools in scenes, a causal error fixed); merged v295 |
| 15 Nov | Build module intro pm.consult.intro (Task 11) | sonnet | 121 | 15 min | 330,894 | accepted with fixes by its review |
| 15 Nov | Review module intro pm.consult.intro | sonnet | 72 | 9 min | 231,228 | accepted with fixes (client problem aligned with portfolio intro, two non-tools replaced, a SAY rule made unneeded); merged v296 |
| 15 Nov | Task 19 step 1: level opener texts (528) | sonnet | 43 | 14 min | 270,606 | accepted with fixes by its review |
| 15 Nov | Review: level opener texts | sonnet | n/a | n/a | n/a | accepted with fixes (68 content or term fixes, all openings varied); found that node validate.js did nothing from the command line and made it run every check; merged v297 |
| 15 Nov | Render PM-20: negotiate, outside, portfolio, consult intros | sonnet | 63 | 63 min | 128,531 | accepted; every guard passed first time; procesingenieurs still unclear; merged v298 |
| 15 Nov | Render PM-19: Dutch re-render after the voice fix (13 films) and scaled and IT-project intros | sonnet | 110 | 3 h 18 min | 207,686 | accepted; three lines reworded to pass the guard; 'IT en agile' still heard as HL by Whisper; merged v299 |
| 15 Nov | Kit: label fit for long map labels in mapScene | sonnet | 62 | 12 min | 185,448 | accepted with fixes by its review |
| 15 Nov | Review: kit label fit | opus | n/a | n/a | n/a | accepted with four fixes (halo clip on descenders, markup guards, $ in replace, generic for every map); 11 films need a re-render; merged v300 |
| 15 Nov | Task 19 step 2: level openers in the app | sonnet | 106 | 53 min | 219,150 | accepted with fixes by its review |
| 15 Nov | Review: level openers in the app | opus | n/a | n/a | n/a | accepted with fixes (cap 1200, passed levels count as seen, 2.5 s load timeout, button labels, unique accessible names); full e2e 111/111; merged v301 |
| 15 Nov | Task 12 part 2: module titles on one line | sonnet | 37 | 14 min | 140,292 | accepted with fixes by its review |
| 15 Nov | Review: module titles | sonnet | n/a | n/a | n/a | accepted with a fix (no title cut off: smaller title below 480 px, two balanced lines below 375 px); full e2e 111/111; it killed a server on port 8123 that may have belonged to another agent; merged v302 |
| 15 Nov | Task 13 step 1: Engineering subject map (four zones) | sonnet | 108 | 86 min | 257,564 | accepted with fixes by its review |
| 15 Nov | Review: Engineering map | opus | n/a | n/a | n/a | accepted with fixes (label-fit test generic, phone map 840 to 741 px); merged v303 |
| 15 Nov | Render PM-21: 11 films re-rendered for the map-label fit; procesingenieurs fixed | sonnet | 86 | 2 h | 170,737 | accepted; every guard passed first time; merged v304 |
| 15 Nov | Build: Engineering field film eng.field.making | sonnet | 150 | 29 min | 449,586 | accepted with fixes by its review |
| 15 Nov | Review: eng.field.making | opus | n/a | n/a | n/a | accepted with fixes (person-scale drawing, a reason for the cartons, mass balance instead of a shared tool, how the stations connect); merged v305 |
| 15 Nov | e2e: free port per run (in-process server) | sonnet | 35 | 90 min | 104,068 | accepted without a separate review (test infrastructure; two parallel mapfit runs and a full smoke 111/111 passed); merged v306 |
| 15 Nov | Render PM-22: eng.field.making | sonnet | n/a | n/a | n/a | accepted; every guard passed first time; merged v307 |
| 15 Nov | Build: Engineering field film eng.field.digital | sonnet | 180 | 28 min | 465,519 | accepted with fixes by its review |
| 15 Nov | Review: eng.field.digital | sonnet | n/a | n/a | n/a | accepted with fixes (map scene trimmed, verbs that fit the tools, MES story aligned); merged v308 |
| 15 Nov | Render PM-23: eng.field.digital | sonnet | n/a | n/a | n/a | accepted; every guard passed first time; tags and gateway heard poorly; merged v309 |
| 15 Nov | Build: Engineering field film eng.field.energy (with kit station labels) | sonnet | 218 | 45 min | 529,863 | accepted with fixes by its review |
| 15 Nov | Review: eng.field.energy | opus | 144 | 20 min | 311,286 | accepted with fixes (station label must shorten its own title, two non-tools replaced, trimmed to ~3:05); merged v310 |
| 15 Nov | Build: first Engineering module intro eng.machining.intro | sonnet | 149 | 36 min | 446,105 | accepted with fixes by its review |
| 15 Nov | Review: eng.machining.intro | opus | 89 | 15 min | 239,841 | accepted with fixes (the map first, a real tool instead of a material, machinists not office staff, trimmed to ~3:05); wrote the rules for the next 25 intros; merged v311 |
| 15 Nov | PM-24: tags/gateway voice and Dutch re-render of eng.field.digital | sonnet | 69 | 30 min | 147,934 | accepted; tags fixed, gateway close; merged v313 |
| 15 Nov | Render PM-25: eng.field.energy and eng.machining.intro | sonnet | n/a | n/a | n/a | accepted; every guard passed first time; lektest, G-code, werkstuknulpunt heard poorly; merged v314 |
| 15 Nov | Build: Engineering intro eng.joining.intro | sonnet | 119 | 24 min | 403,659 | accepted with fixes by its review |
| 15 Nov | Review: eng.joining.intro | sonnet | n/a | n/a | n/a | accepted with fixes (three groups in module order, a real tool instead of a control and a result, the guard drawn with its reason); merged v315 |
| 15 Nov | Build: Engineering intro eng.moulding.intro | sonnet | 124 | 27 min | 429,398 | accepted with fixes by its review |
| 15 Nov | Review: eng.moulding.intro | sonnet | n/a | n/a | n/a | accepted with small fixes (reasons for lit details, cover at field-film scale, trimmed); merged v316 |
| 15 Nov | Build: Engineering intro eng.mechanics.intro | sonnet | 109 | 20 min | 319,204 | accepted with fixes by its review |
| 15 Nov | Review: eng.mechanics.intro | sonnet | n/a | n/a | n/a | accepted with fixes (sling with a reason, rigger no longer hides lit parts, steel rack in view); merged v317 |
| 15 Nov | Build: Engineering intro eng.process.intro | sonnet | 95 | 17 min | 332,941 | accepted with fixes by its review |
| 15 Nov | Voice fix PM-26: G-code, werkstuknulpunt, centreerboor, lektest; re-render two Dutch tracks | sonnet | n/a | n/a | n/a | accepted; listen guard passed; merged v318 |
| 15 Nov | Review: eng.process.intro | sonnet | 55 | 7.5 min | 193,840 | accepted with fixes (processchema replaces apparaatcode as tool, unit operations named, sacks given a reason); merged v318 |
| 15 Nov | Build: Engineering intro eng.drawings.intro | sonnet | 144 | 25 min | 367,315 | accepted with fixes by its review |
| 15 Nov | Review: eng.drawings.intro | sonnet | 61 | 9.5 min | 209,918 | accepted with fixes (tags shown only when named, PID-regelaar "gebruiken", start line); merged v320 |
| 15 Nov | Build: Engineering intro eng.gridbasics.intro | sonnet | 120 | 17 min | 344,365 | accepted with fixes by its review |
| 15 Nov | Review: eng.gridbasics.intro | sonnet | 75 | 9.6 min | 203,161 | accepted with fixes (inverter and panels dropped for kVA, one tool per topic 2 and 3, hedges, operator up to the meter); merged v321 |
| 15 Nov | Build: Engineering intro eng.transformers.intro | sonnet | 98 | 14 min | 317,868 | accepted with fixes by its review |
| 15 Nov | Review: eng.transformers.intro | sonnet | 73 | 8.8 min | 221,564 | accepted with fixes (scene 5 camera, opening group words, reason for cooling ribs, Expert line to lesson titles); merged v322 |
| 15 Nov | Render PM-27: joining, moulding, mechanics, process intros | sonnet | 69 | 63 min | 150,374 | accepted; two Dutch comma pauses reworded; several words heard poorly (vuleenheid, MIG, spuitgieten, unit operations, hardheidsmeting, FEM-plot); merged v323 |
| 15 Nov | Build: Engineering intro eng.switchgear.intro | sonnet | 91 | 17 min | 286,880 | accepted with fixes by its review |
| 15 Nov | Review: eng.switchgear.intro | sonnet | 72 | 13 min | 221,025 | accepted with fixes (hall B agrees with field film and transformers intro, RMU said of a netstation, installer tests the relay, you touch nothing); merged v323 |
| 15 Nov | Build: Engineering intro eng.power.intro | sonnet | 68 | 12 min | 291,182 | accepted with fixes by its review |
| 15 Nov | Review: eng.power.intro | sonnet | 62 | 9.3 min | 176,121 | accepted with one fix (the drawn 10 % label now said in the narration); merged v324 |
| 15 Nov | Build: Engineering intro eng.fluids.intro | sonnet | 113 | 19 min | 370,127 | accepted with fixes by its review |
| 15 Nov | Review: eng.fluids.intro | sonnet | ~75 | n/a | n/a | accepted with fixes (exchanger moved off the motor and hose so hall B agrees, Moody gives the friction factor, hedges, curves cross at the duty point); merged v326 |
| 15 Nov | Build: Engineering intro eng.gridops.intro | sonnet | 85 | 16 min | 329,591 | accepted with fixes by its review |
| 15 Nov | Review: eng.gridops.intro | sonnet | ~45 | n/a | n/a | accepted with fixes (Gevorderd risk beat cut, planner renamed werkvoorbereider, dark hall hedged, drawn labels named); merged v327 |
| 15 Nov | Build: Engineering intro eng.gridplanning.intro | sonnet | 97 | 17 min | 354,264 | accepted with fixes by its review |
| 15 Nov | Review: eng.gridplanning.intro | sonnet | ~60 | n/a | n/a | accepted with fixes (dashed cable given a reason, design topic one tool, CSC chip with full word, labels named, camera); merged v328 |
| 15 Nov | Build: Engineering intro eng.itbasics.intro | sonnet | 115 | 17 min | 326,712 | accepted with fixes by its review |
| 15 Nov | Review: eng.itbasics.intro | sonnet | 85 | 10.6 min | 204,465 | accepted with fixes (seven tools to four, firewall left to cyber, virtuele machine and query, two SAY rules dropped, you at the field-film spot); merged v329 |
| 15 Nov | Voice fix PM-28: vuleenheid, frame, spuitgieten, spuit/sluitunit, hardheidsmeting; eight Dutch tracks re-rendered | sonnet | 115 | 83 min | 241,358 | accepted; all guards passed; MIG, FEM-plot, positioner, Spuitgieten still misheard by Whisper (left, Merijn 15 Nov); merged v330 |
| 15 Nov | Build: Engineering intro eng.ot.intro | sonnet | 98 | 16 min | 359,992 | accepted with fixes by its review |
| 15 Nov | Review: eng.ot.intro | sonnet | 61 | 8.7 min | 214,442 | accepted with fixes (eight tools to four, patching left to cyber, 203 to 182 s, labels only when named, three SAY rules dropped); merged v331 |
| 15 Nov | Build: Engineering intro eng.cyber.intro | sonnet | 102 | 18 min | 377,465 | accepted with fixes by its review |
| 15 Nov | Review: eng.cyber.intro | sonnet | 72 | 9.5 min | 195,743 | accepted with fixes (ways-in beat and board sentence cut, 191 to 181 s, law card as narrated, usb rule dropped); merged v332 |
| 15 Nov | Proposal: Task 14 two Projects modules (pm.approach, pm.formats) | opus | 46 | 8.3 min | 207,331 | proposal written; seven questions to Merijn |
| 15 Nov | Build: Engineering intro eng.lines.intro | sonnet | 45 | 8 min (after resume) | 304,429 | commit blocked by the permission check; committed by the integrator with Merijn's OK; accepted with fixes by its review |
| 15 Nov | Review: eng.lines.intro | sonnet | ~60 | ~25 min | n/a | accepted with fixes (signaalzuil replaces transportband, 198 to 191 s, labels named); merged v335 |
| 15 Nov | Render PM-29: nine Engineering intros (drawings, seven energy, itbasics) | sonnet | 78+ | 2 h 15 min incl. limit pause | 182,923 | accepted; 18 guards passed; one gridplanning line shortened for a cue split; 9 of 37 tool words heard poorly (not chased); merged v336 |
| 15 Nov | Build: Engineering intro eng.industry40.intro | sonnet | 83 | 13 min | 309,448 | accepted with fixes by its review |
| 15 Nov | Review: eng.industry40.intro | sonnet | ~75 | n/a | n/a | accepted with small fixes (unit lit with its card, wèrhaus spelling, en wording, Expert title); merged v337 |
| 15 Nov | Build: Task 14 module pm.approach | sonnet | 116 | 28 min | 447,090 | accepted with fixes by its review |
| 15 Nov | Review: pm.approach | opus | 112 | 15 min | 314,632 | accepted with fixes (PMBOK, Microsoft and ASQ facts corrected to sources, shared definitions identical, eight giveaway answers rebalanced, Dutch); merged v338 |
| 15 Nov | Voice PM-30: Radical Candor (Rèddikal Kender), MORE PIES (More paiz) in pm.lead.intro; Dutch track re-rendered | sonnet | 54 | 36 min | 160,917 | accepted; guard passed; same MORE PIES fix for pm.intake.firsttalk and pm.outside.jargon left for the next Projects render batch (integrator decision); merged v339 |
| 15 Nov | Build: Task 14 module pm.formats | sonnet | 130 | 31 min | 445,001 | accepted with fixes by its review |
| 15 Nov | Review: pm.formats | opus | ~80 | ~15 min | n/a | accepted with fixes (IAF names fetched, works council consent, Diehl & Stroebe, shared definitions, 13 giveaway answers rebalanced, Dutch); uneven seven-tile row kept; merged v340 |
| 15 Nov | Build: Engineering map plant-zone split + zone track list | sonnet | 52 | 11 min | 170,367 | done except MAP_H in 20 film builds (blocked by its brief); accepted with fixes by its review |
| 15 Nov | Review: Engineering map plant-zone split | opus | 125 | 67 min | 219,474 | accepted with fixes (own terracotta zone token, film builds read the sheet from engMap.view, e2e zone list, field films say five zones); merged v341 |
| 15 Nov | Build: Projects intro pm.approach.intro | sonnet | 155 | 22 min | 415,025 | accepted with fixes by its review |
| 15 Nov | Review: pm.approach.intro | sonnet | ~48 | ~25 min | n/a | accepted with fixes (recap scene cut, 184 to 165 s, hedges, sticky notes, spreadsheet rule dropped); merged v342 |
| 15 Nov | Task 17 step K: points kit | opus | 82 | 26 min | 291,167 | accepted with fixes by its review |
| 15 Nov | Review: Task 17 step K | opus | ~75 | ~45 min | n/a | accepted with fixes (one MAX_TOTAL 360, size allowance for all extended films, stronger point check, unit/acronym labels exempt, checkScope 1000x faster); merged v344 |
| 15 Nov | Build: Projects intro pm.formats.intro | sonnet | 113 | 22 min | 326,204 | accepted with fixes by its review |
| 15 Nov | Review: pm.formats.intro | sonnet | ~60 | n/a | n/a | accepted with small trims (171 to 169 s); merged v345 |
| 15 Nov | Build: Engineering field film eng.field.run | sonnet | 128 | 18 min | 371,720 | accepted with fixes by its review |
| 15 Nov | Review: eng.field.run | sonnet | ~45 | ~25 min | n/a | accepted with small fixes (takt is worked out, je watches, hedges, the switch named); merged v346 |
| 15 Nov | Render PM-31: ot, cyber, lines, industry40 intros | sonnet | 84 | 59 min | 151,811 | accepted; all guards passed; two closing lines split for a cue break; 6 tool words heard poorly (not chased); merged v347 |
| 15 Nov | Build: Engineering intro eng.flow.intro | sonnet | 95 | 13 min | 302,109 | accepted with fixes by its review |
| 15 Nov | Review: eng.flow.intro | sonnet | ~40 | ~25 min | n/a | accepted with two small fixes (labels only when named); merged v348 |
| 15 Nov | Build: Engineering field film eng.field.better | sonnet | 120 | 19 min | 378,398 | accepted with fixes by its review |
| 15 Nov | Review: eng.field.better | sonnet | 51 | 7.4 min | 206,952 | accepted with fixes (np-chart story made a pass/fail count, 192 to 186 s, you at the run film position); merged v349 |
| 15 Nov | Build: Engineering intro eng.quality.intro | sonnet | 78 | 11 min | 281,581 | accepted with fixes by its review |
| 15 Nov | Review: eng.quality.intro | sonnet | ~40 | n/a | n/a | accepted with fixes (X-bar/R-kaart replaces turflijst for SPC, Cpk wording, quarantine mark visible); merged v351 |
| 15 Nov | Build: Engineering intro eng.maintenance.intro | sonnet | 98 | 12 min | 294,440 | accepted with fixes by its review |
| 15 Nov | Review: eng.maintenance.intro | sonnet | ~75 | ~25 min | n/a | accepted with two small fixes (operators stress rule, map zoom keeps the zone name); merged v352 |
| 15 Nov | Build: Engineering intro eng.safety.intro | sonnet | 96 | 15 min | 302,610 | accepted with fixes by its review |
| 15 Nov | Review: eng.safety.intro | sonnet | ~75 | ~40 min | n/a | accepted with fixes (LMRA tied to the plan, electrical work and permit pointer beat, start advice corrected); merged v353 |
| 15 Nov | Build: Engineering intro eng.improve.intro | sonnet | 103 | 18 min | 315,670 | accepted with fixes by its review |
| 15 Nov | Review: eng.improve.intro | sonnet | ~75 | n/a | n/a | accepted with fixes (187 to 171 s, proef replaces PDCA as tool, andon cord said, operators rule test added); merged v354 |
| 15 Nov | Build: Engineering intro eng.cost.intro | sonnet | 92 | 13 min | 323,668 | accepted with fixes by its review |
| 15 Nov | Review: eng.cost.intro | sonnet | ~40 | n/a | n/a | accepted with fixes (179 to 173 s, payback dropped as story word, unsupported claim replaced); merged v355 |
| 15 Nov | Build: Engineering intro eng.spc.intro | sonnet | 114 | 17 min | 319,167 | accepted with fixes by its review |
| 15 Nov | Review: eng.spc.intro | sonnet | ~95 | incl. limit pause | n/a | accepted with fixes (capability from weighed values, kepeibiliti rule, signal hedged, 177 to 172 s); merged v356 |
| 15 Nov | Build: Engineering intro eng.reliability.intro | sonnet | 136 | 19 min | 343,541 | accepted with fixes by its review |
| 15 Nov | Review: eng.reliability.intro | sonnet | ~33 | n/a | n/a | accepted with fixes (vormparameter replaces non-term Weibull-fit, failure-finding verb, hedge); merged v357 — last Engineering intro |
| 15 Nov | Voice fix PM-28: poorly heard words in four intros | sonnet | stopped on the usage limit, work saved | | | |
| 15 Nov | Build: pm.field.lifecycle with seven stations + ordinal fixes in four pm intros | sonnet | 106 | 31 min | 330,619 | in review (sonnet) |
| 15 Nov | Review: pm.field.lifecycle (7 stations) | sonnet | 108 | 19 min | 242,738 | accepted with fixes (261 to 242 s, page 298.6 to 283 KB via flatter figures, desk reads as a desk); to merge with render PM-32 |
| 15 Nov | Render PM-32: Projects batch (lifecycle, four ordinal intros, two new intros, MORE PIES in two lesson films) | sonnet | stopped on the usage limit, work saved | | | |
| 15 Nov | Render PM-33: plant zones (two field films, seven intros) | sonnet | stopped on the usage limit, work saved | | | |
| 15 Nov | Task 17 pilot P1: split eng.machining.cnc into four films | sonnet | 211 | 39 min | 550,774 | in review (opus) |
| 15 Nov | Review: pilot P1 cnc split | opus | stopped on the usage limit, work saved | | | |
| 16 Nov | Build: visitor tour page + welcome choice (+ zone-list fix) | sonnet | 76 | 14 min | 194,981 | accepted after one fix round (map crops replaced by zone lists); checked by the integrator; merged v360 |
| 16 Nov | Build: wider desktop layout (>=1024 px) + subject names prominent on the start cards | sonnet | 68 | 14 min | 202,074 | accepted; checked by the integrator; merged v361 |
| 15 Nov | Task 17 pilot P1: split eng.machining.cnc into four films | sonnet | 211 | 39 min | 550,774 | accepted with fixes by its review |
| 16 Nov | Review: pilot P1 cnc split | opus | ~110 | ~2.5 h active (paused overnight) | n/a | pass with 7 fixes (staging truth, repetition, highlights, readout overlap, G91 picture, label sizes, nl/en); tree shake moved into films/_kit/shake.mjs; merged v363 |
| 2026-11-16 | PM-32 render: pm.field.lifecycle, approach/formats intros, intake/plan/run/land intros, MORE PIES nl re-renders | sonnet | ~190 | ~5 h (incl. usage-limit pause) | 213k | done; 16 MP4s guard PASS, merged v364 |
| 2026-11-16 | PM-33 render: eng.field.run, eng.field.better, flow/quality/maintenance/safety/improve/cost/spc/reliability intros | sonnet | 45 | ~69 min | 145k | done; 20 MP4s guard PASS, merged v366 |
| 2026-11-17 | Triage of the 40 Projects lesson films (keep film or text-first) | sonnet | 14 | 2 min | 129k | done; 21 keep, 19 text; integrator flipped pm.plan.risk to keep |
| 2026-11-17 | Task 17 pilot B: extend eng.moulding.cycle | sonnet | 35 | 8 min | 248k | stopped, rightly: 46 points (1,780 words) cannot fit 360 s; ruling: split per D3 (forced); tool counts undercount ~4x, check words vs ~790 budget before each extend |
| 2026-11-17 | Task 17 B1 #2: split eng.joining.arc into four one-lesson films | sonnet | 161 | 26 min | 512k | done (7007748); 49 points claimed, 193-228 s; SAY list for review |
| 2026-11-17 | Task 17 pilot B: split eng.moulding.cycle into four one-lesson films | sonnet | ~120 | ~3.5 h | - | done (f5c7e02); 45 points claimed, 1 reading (pointer); 169-246 s designed |
| 2026-11-17 | Review of the eng.joining.arc split | sonnet | 146 | 22 min | 359k | approved (36d6d02); 6 small fixes; SAY rules for welding standards added by the integrator |
| 2026-11-17 | Review of Task 17 pilot B (eng.moulding.cycle split) | opus | 106 | 20 min | 292k | approved (ee692d7); 8 fixes incl. card rows a beat late, blank displays, empty stage, scrap truth, padded tour cut (246 to 224 s); integrator added the PA6 rule and dropped the size allowance |
| 2026-11-17 | Kernzin batch 1: pm.intake, plan, run, land, lead (80 lessons) | sonnet | 49 | 5 min | 158k | done (75a3acf); review dispatched |
| 2026-11-17 | Review of kernzin batch 1 (pm.intake, plan, run, land, lead) | sonnet | 35 | - | - | done (6641155); 32 of 80 changed, ~8 claimed what the lesson does not say |
| 2026-11-17 | Kernzin batch 2: pm.agile, approach, close, consult, devops, formats (96 lessons) | sonnet | 46 | 4 min | 188k | done (2d85685); review dispatched |
| 2026-11-17 | Review of kernzin batch 2 (pm.agile, approach, close, consult, devops, formats) | sonnet | 55 | 25 min | - | done (53ec0d8); 13 lessons changed, mostly nl/en mismatches and overstated claims |
| 2026-11-17 | Kernzin batch 3: pm.itproject, negotiate, outside, perform, portfolio, scaled, stuck (112 lessons) | sonnet | ~95 | ~45 min | - | done (36fabb2); review dispatched |
| 2026-11-21 | Render of the four cnc pilot films (Task 17 P1) | sonnet | ~146 | ~3 h render (plus usage-limit pause) | 173k | done (94472ba); 8 guard PASS; integrator re-encoded to CRF 34 before upload |
| 2026-11-21 | Review of kernzin batch 3 (pm.itproject … pm.stuck) | sonnet | ~60 | - | 292k | done (5ae9ff2); 16 lessons changed (hedges, conditions, core) |
| 2026-11-21 | Design pass for Merijn's v18 points | opus | 41 | 13 min | 233k | done (fd85259); docs/superpowers/specs/2026-11-21-v18-design.md, 10 MC questions |
| 2026-11-21 | v18 F2: question standard and lint | sonnet | ~30 | 20 min | - | done (ad51e0e); 5,498 findings, ratchet baseline; review dispatched |
| 2026-11-21 | v18 F4: method families and DMAIC fix (pm.approach + intro film) | sonnet | ~45 | 20 min | - | done (08099a8); 14 methods in 4 families + hybrid, DMAIC as project structure; review dispatched, render after |
| 2026-11-21 | v18 F1: question kinds engine (best, all, gap, order, match) | sonnet | ~45 | - | - | done (9b47ec0); 1187 tests; opus review dispatched |
| 2026-11-21 | Review of v18 F2 (question standard and lint) | sonnet | ~45 | ~30 min | - | done (04fda51); lint moved to scripts/, tuned, new nobody rule; 5,609 findings baseline |
| 2026-11-21 | Review of v18 F4 (method families, approach intro film) | sonnet | 47 | 7 min | 146k | approved (cbf7fd0); 3 small fixes (choose line, 8D scope); integrator added SAY rules; render dispatched |
| 2026-11-21 | Review of v18 F1 (question kinds engine) | opus | ~40 | 7 min | - | approved (855db1f); 6 fixes: word-bank typo, digits, ij and spacing, number guard, best pre parity, focus |
| 2026-11-21 | v18 D1: DMAIC proposal (road, pm.measure, pm.analyse) | opus | ~40 | 11 min | - | done (4c3e002); 5 MC questions for Merijn |
| 2026-11-21 | v18 F3: skip recurring reviews (option A, three controls) | sonnet | ~45 | ~8 min | - | done (0c5339e); opus review dispatched (storage, sync) |
| 2026-11-21 | v18 T1: bank and blueprint schema and validator | sonnet | ~50 | ~30 min | - | done (3b92ab0); opus review dispatched |
| 2026-11-21 | Render of pm.approach.intro (v18 F4) | sonnet | ~37 | 14 min | - | done (fa59852); both guard PASS, DMAIC heard as letters |
| 2026-11-21 | Review of v18 F3 (review skip) | opus | 38 | 4 min | 136k | approved (b5e3505); 4 fixes (guide light after skip, settings order, double button, wording) |
| 2026-11-21 | Kernzin batch 4: eng.cost, cyber, drawings, fluids, gridbasics, gridops (96 lessons) | sonnet | ~90 | two sessions (usage-limit pause) | - | done (8835625); review dispatched |
| 2026-11-21 | Review of v18 T1 (bank schema and validator) | opus | ~40 | 6 min | - | approved (8572f90); fixes: banklist.js so a failed load throws, gap-free ids, bank id helpers, quote rules (6 words, gist allowed) |
| 2026-11-21 | Review of kernzin batch 4 (eng.cost … eng.gridops) | sonnet | ~60 | two sessions (usage-limit pause) | - | done (8caec5d); 26 of 96 changed (hedges, units, five rules, narrowed claims) |
| 2026-11-21 | v18 G1: picture kit and lesson pictures field | sonnet | - | two sessions (usage-limit pause) | - | done (52e7cac); families table in pm.approach; review dispatched |
| 2026-11-21 | Review of v18 G1 (picture kit) | sonnet | - | - | - | approved (912f1e6); 4 fixes (grid labels, cycle overlap, hyphenation, tone bars) |
| 2026-11-21 | v18 T2: practice test engine and screen | sonnet | ~95 | ~1 h 50 min | - | done (c8c9ba9); opus review dispatched with three rulings (earlier pick, score on last answer, smoke count) |
| 2026-11-21 | Kernzin batch 5: eng.gridplanning, improve, industry40, itbasics, joining, lines (112 lessons) | sonnet | ~70 | - | - | done (5ee2961); review dispatched |
| 2026-11-21 | v18 P0: pilot module pass on pm.plan (questions, bank, blueprint) | sonnet | ~85 | 25 min | - | done (7c2df77); 160 questions rewritten, 43-item bank, lint 157 to 0; opus review dispatched |
| 2026-11-22 | Review of kernzin batch 5 (eng.gridplanning … eng.lines) | sonnet | ~53 | ~45 min | 329k | done (a5bfd33); 17 lessons changed (hedges, wider claims, partial lists, recall focus) |
| 2026-11-22 | Review of v18 T2 (practice tests) | opus | ~80 | ~1.5 h active (plus usage-limit pause) | - | approved (69ff752); rulings built (test pick between modules, score at last answer, smoke count); fixes: order-independent sync merge, result focus and scroll, gold wording; test answers not counted against the review cap |
| 2026-11-22 | Kernzin batch 6: eng.maintenance, mechanics, ot, power, process, quality (97 lessons) | sonnet | 71 | 10 min | 330k | done (b229bea); review dispatched |
| 2026-11-22 | Review of v18 P0 (pm.plan pilot pass) | opus | ~95 | ~1.5-2 h active (plus usage-limit pause) | - | approved (af0a3ab); 17 nobody-options replaced, 1 untaught key, 8 best whys, ~25 length tells; key-longest 2.7 % nl / 8 % en; screen test made kind-aware |
| 2026-11-22 | v18 T3: AI extra practice tests | sonnet | ~67 | 12 min | 271k | done (c5fc1a8); lint rules moved to src/core/questionlint.js; opus review dispatched |
| 2026-11-22 | Review of kernzin batch 6 (eng.maintenance … eng.quality) | sonnet | ~55 | ~35 min | - | done (49e7f83); 32 lessons changed (wider claims, hedges, units, full lists) |
| 2026-11-24 | Kernzin batch 8: eng.safety, spc, switchgear, transformers (64 lessons) | sonnet | 37 | 7 min | 217k | done (7565318); worktree started stale, reset to head; review dispatched |
| 2026-11-24 | Review of kernzin batch 8 (eng.safety … eng.transformers) | sonnet | 26 | 5 min | 222k | approved with fixes (3fd8d03); 21 lessons changed (wider claims, hedges, missing limits, a false DGA claim, grammar) |
| 2026-11-24 | Kernzin batch 7: eng.machining, moulding, reliability (64 lessons) | sonnet | 57 | 6.5 min | 214k | partly committed (3e16094 reliability); machining and moulding commits refused by the permission check, waiting on Merijn |
| 2026-11-24 | v18 T3 rebuild: AI extra practice tests (first build lost, never pushed) | sonnet | 67 | 25 min | 252k | done (2be0867); 39 new tests; opus review dispatched with seven rulings |
| 2026-11-24 | Review of v18 T3 (AI extra tests) | opus | 98 | ~45 min (mostly e2e) | 229k | approved with fixes (5c22c4a); output caps, cache budget, apply at last answer, flagged not counted as misses, T2 e2e answer loop for all kinds, e2e/out untracked; 3 Today-card e2e and flair step fail on baseline too |
| 2026-11-25 | Review of kernzin batch 7 (eng.machining, moulding, reliability) | sonnet | 24 | 4.5 min | 190k | approved with fixes (753e07a); 17 lessons changed (wider claims, hedges, attribution, grammar); moulding.machine "zes stappen" not named in the lesson |
| 2026-11-28 | pm.scaled clarity audit and rewrite proposal | opus | - | - | - | done (d6f9b7d); five worst problems, Hoogveld running example, build cut S1a-S4, five questions for Merijn |
| 2026-11-27 | v18 P-n: module pass pm.approach (questions, bank, blueprint, DMAIC, pictures) | sonnet | - | - | - | done (ea45476); 160 questions, 40-item bank, lint 131 to 0, 4 pictures; review dispatched (results recovered after a container restart) |
| 2026-11-27 | v18 P-n: module pass pm.intake (questions, bank, blueprint, DMAIC, Measure plan in charter, pictures) | sonnet | - | - | - | done (a834fcc); 160 questions, 44-item bank, lint 156 to 0, 4 pictures; review dispatched |
| 2026-11-28 | Review of module pass pm.intake | sonnet | 48 | 9 min | 297k | approved with fixes (b6f5e3b); ~45 edits: key-longest 41 % to 17 %, 6 weak options, 6 stem/key mismatches, b28 level |
| 2026-11-28 | Review of module pass pm.approach | sonnet | 63 | 11 min | 293k | approved with fixes (3205164); 17 lesson slots and 16 bank items fixed (two answers open, nobody-options, give-aways, length), 3 blueprint traps; D2b notes in the DMAIC proposal section 7 |
| 2026-11-28 | pm.scaled S1a: topics safe and portfolio rewritten (Maasveld Netbeheer example), 11 pictures, lpm retired | sonnet | 90 | 25 min | 376k | done (4b65c67); film removed from why/roles, old film data patched as stopgap; opus review dispatched |
| 2026-11-28 | v18 P-n: module pass pm.run (first agent) | sonnet | - | - | - | stopped on the 5-hour limit after questions, bank, openers (c54f206) |
| 2026-12-03 | Finish module pass pm.run (pictures wired, DMAIC sentences) | sonnet | 41 | 4 min | 167k | done (2b6417f) |
| 2026-12-03 | Review of module pass pm.run | sonnet | 42 | 9 min | 282k | approved with fixes (8c4009a); distractors, 3 two-answer items incl. b36, key-longest 24 % to 12 %, DMAIC tautology fixed |
| 2026-11-28 | v18 P-n: module pass pm.land (first agent) | sonnet | - | - | - | stopped on the 5-hour limit after questions, DMAIC, 9 pictures (3ab85eb) |
| 2026-12-03 | Finish module pass pm.land (bank, blueprint, key lengths) | sonnet | 74 | 16 min | 309k | done (eaa7267); 40-item bank, key-longest 24 % to 12 %; review dispatched |
| 2026-12-03 | Opus review of pm.scaled S1a (after a usage-limit restart) | opus | ~162 | 17 min | 312k | approved with fixes (a019fa6); old PI film off piplanning, Kanban 'Ready', predictability rule, horizons, example consistency, key-longest 66 % to 23 %, nonsense options; take-along in proposal section 7 |
| 2026-12-03 | Review of module pass pm.land | sonnet | 57 | 12 min | 283k | approved with fixes (548f4ae); 3 soft spots ruled, ~15 nobody-options and a second defensible answer replaced, b6/b37 best items, DMAIC sentence in each topic's Basis lesson, savings picture added |
| 2026-12-03 | pm.scaled S1b, pm.close pass, pm.formats pass (first agents) | sonnet | - | - | - | all three stopped on the 5-hour limit; WIP saved as commits (aa01b9c, d7b6b0b, d455cd2) |
| 2026-12-04 | Finish pm.scaled S1b (hybrid, alternatives; nexus/spotify retired) | sonnet | 97 | 16 min | 290k | done (386b6a9); hybrid film taken off stagegate/longlead (orphaned); opus review dispatched |
| 2026-12-04 | Finish module pass pm.close | sonnet | 125 | 19 min | 106k | done (3a5dc01); bank 40/lang, 8 pictures, DMAIC sentences, lint 0; review dispatched |
| 2026-12-04 | Review of module pass pm.close | sonnet | 48 | 6 min | 273k | approved with fixes (9616fbe); v13 fixture verified against pre-pass files, nobody-options and an unclear key fixed, b10/b17 meaning restored, key tells lengthened, two openers aligned |
| 2026-12-04 | Review of pm.scaled S1b (hybrid, alternatives) | opus | 85 | 14 min | 298k | pass after fixes (56238c4); one hybrid timeline, LeSS timebox cut, Cooper and Solution Train introduced, partly-true distractors replaced, facts checked against sources |
| 2026-12-04 | Finish pm.formats pass; D2 map mechanism | sonnet; opus | - | - | - | both stopped on the 5-hour limit; formats WIP saved as 2183219 (pass-formats-3), D2 had no commits |
| 2026-12-04 | Finish module pass pm.formats (resumed after limit) | sonnet | - | - | - | done (eb7c7a9); bank 40/lang, 8 pictures, DMAIC toolbox sentences, lint 170 to 0; review dispatched |
| 2026-12-04 | Review of module pass pm.formats | sonnet | 53 | 9 min | 259k | approved with fixes (b17f37d, committed by the integrator with Merijn's OK); fixture verified, contradicting key, nobody-options, best items without runner-up fixed |
| 2026-12-04 | pm.scaled S2 bank and blueprint | sonnet | - | - | - | built, checks green, not committed (git commit refused by the permission check); waits for Merijn |
| 2026-12-04 | Review of pm.scaled S2 bank | sonnet | 29 | 4 min | 161k | sound with fixes (a56d52d); b19 best to mc, b27 parallel options, b33 gap wording, NL b32 key shortened |
| 2026-12-04 | D2 DMAIC map mechanism (resumed after limit) | opus | ~75 | - | - | done (fce52ef on dmaic-d2), 16 tests added, held until D3; opus review next |
| 2026-12-04 | Opus review of D2 map mechanism | opus | - | - | - | passed after two fixes (4655f80); other maps byte-identical, D3 simulated; held until D-int |
| 2026-12-04 | D2b route lessons for the DMAIC road | sonnet | - | - | - | done (044a3c1 on dmaic-d2b); 2 film tests red (pm.approach.intro asserts old terms), held; review next |
| 2026-12-04 | Review of D2b route lessons | sonnet | 25 | 2.5 min | 138k | passed after fixes (5345e7b); b6 and two lesson keys shortened, leftover "stage" wording; D2 and D2b merged on dmaic-int (8edbe12) |
| 2026-12-04 | D3a build pm.measure | sonnet | 147 | 42 min | 99k | done (d879024 on dmaic-d3a); field film needs a Measure station; opus review next |
| 2026-12-04 | Opus review of pm.measure (D3a) | opus | 88 | 16 min | 331k | passes after fixes (53a524b); Little, GRR, Cpk, percentile, run rule facts fixed, running example aligned; caught that Q4 B (delivery lesson) was not built |
| 2026-12-06 | pm.measure delivery lesson per Q4 B (resumed after limit) | sonnet | - | - | - | done (4fd218c on d3a-delivery); enough content moved to plan and people, 5 bank items added; review next |
| 2026-12-06 | Review of pm.measure delivery lesson | sonnet | 25 | 2 min | 121k | sound (69324d1); b42/b43 sources fixed; D3a merged into dmaic-int (6a4f60d) |
| 2026-12-06 | D3b build pm.analyse | sonnet | 155 | 38 min | 293k | built (7ca6a3b on dmaic-d3b, committed by the integrator after the permission check refused the agent); review next |
| 2026-12-06 | Review of pm.analyse (D3b) | sonnet | 97 | 15 min | 360k | passed after fixes (e7f1bd4); running example reconciled (3.6 days = 2.5 + 1.1), numbers, p-value wording, Dutch titles and house terms, key positions spread; merged into dmaic-int (545ee34) |
| 2026-12-06 | Rebuild and render pm.approach.intro and pm.field.lifecycle | sonnet | - | - | - | stopped at the pause (Merijn); WIP aea7b36 on dmaic-films, tests green, lifecycle render and film review open |
| 2026-12-06 | Film triage list (read-only) | haiku | 16 | 3 min | 146k | done: Projects 12 keep / 70 remove, Engineering 118 keep / 26 remove (lesson rows); 35 films without a rendered video; awaiting Merijn |
| 2026-12-06 | Remove films per triage | sonnet | 45 | 6 min | 122k | done: 74 Projects and 26 Engineering lesson films off, 51 unused film pages dropped; Engineering commit (8e6f30f) by the integrator after the permission check refused it; focused review next |
| 2026-12-06 | Focused review of film removal | sonnet | 11 | 1 min | 103k | sound, no fixes; borderline lessons checked in en, six-lesson spot-check skipped (film asserts already pin the points in the text); merged |
| 2026-12-06 | Practice test no-repetition rule (resumed after limit) | sonnet | 13 | 2 min | 151k | done, 1350 pass; no copies found in the 8 Projects banks; opus review next |
| 2026-12-06 | Review of practice test no-repetition rule (shared code) | opus | 52 | 7 min | 167k | fix first: 6 bugs fixed (openTests offered bankless tests, variant cap on real size, AI top-up, number-stripped copy check found 4 copies, variant ids, real-bank test); merged |
| 2026-12-06 | Bank eng.gridbasics (40 items per language, 3 variants) | sonnet | 71 | 17 min | 304k | done, 1356 pass; b16 load-shedding order flagged; review next |
| 2026-12-06 | Review of bank eng.gridbasics | sonnet | 39 | 9 min | 250k | fix first: 10 items rewritten (b16 load shedding, b3/b22/b32/b14/b17/b9/b34/b13 too close to lessons, b23 variant numbers); merged |
| 2026-12-06 | Bank eng.switchgear (40 items per language, 0 variants) | sonnet | 51 | 18 min | 325k | done, 1357 pass; F-gas and NEN 3840 facts flagged; review next |
| 2026-12-06 | Review of bank eng.switchgear | sonnet | 47 | 9 min | 258k | fix first: 7 items too close to lessons rewritten, F-gas checked on EUR-Lex (putting into operation), b10/b11/b28 assumptions stated; merged |
| 2026-12-06 | Bank eng.transformers (40 items per language, 0 variants) | sonnet | 57 | 19 min | 351k | done, 1358 pass; listed lesson items first; review next |
| 2026-12-06 | Review of bank eng.transformers | sonnet | 41 | 9 min | 231k | fix first: 10 items too close to lesson sums rewritten, lesson numbers changed in 4, real Tier 2 limits in b36, nl units; merged |
| 2026-12-07 | Bank eng.power (40 items per language, 0 variants; resumed after limit) | sonnet | 23 (resume) | 8 min | 318k | done, 1359 pass; review next |
| 2026-12-07 | Review of bank eng.power | sonnet | 45 | 16 min | 314k | fix first: 15 items rewritten (lesson copies), 2 factual errors (b37 dew point, b38 incoherent stem), 6 smaller fixes; merged |
| 2026-12-07 | Bank eng.fluids (40 items per language, 0 variants) | sonnet | 60 | 24 min | 104k | done, 1360 pass; review next |
| 2026-12-07 | Review of bank eng.fluids (resumed after limit) | sonnet | 19 (resume) | 3 min | 200k | pass with fixes: 3 lesson echoes rewritten (b5, b23, b32), b22 wording; steam values confirmed; merged |
| 2026-12-07 | Bank eng.gridops (40 items per language, 0 variants) | sonnet | 63 | 22 min | 360k | done, 1361 pass; flagged a possible lesson error on compensation; review next |
| 2026-12-07 | Review of bank eng.gridops (with the new calculation cap) | sonnet | 61 | 14 min | 298k | fix first: 18 items rewritten, 3 changed; calculation items down to 2; compensation lesson checked against Netcode 8.8, correct (13 h is EUR 55); unconfirmed lesson facts no longer carry an item; merged |
| 2026-12-07 | Calculation cap validator (ratchet) + eng.gridbasics rewrite to 2 calculation items | sonnet | 51 | 9 min | 200k | done, 1364 pass; 9 items replaced; validator checked by the integrator |
| 2026-12-07 | Review of the gridbasics calculation rewrite (9 items) | sonnet | 21 | 3 min | 131k | 2 items reworked (b12 re-skin of a recall, b29 unconfirmed 2027 tariff claim); merged |
| 2026-12-09 | eng.switchgear bank rewrite to 2 calculation items | sonnet | 38 | 11 min | 253k | done, 1364 pass; 14 items replaced, removed from the calc pending list |
| 2026-12-09 | Review of the switchgear calculation rewrite | sonnet | 30 | 6 min | 174k | sound with fixes: b5 defensible distractor, b9 and b33 lesson echoes, b20 GWP basis, b39 premise; merged |
| 2026-12-10 | Micro-lessons design | opus | ? | ? | ? | done: parts in lessons, append-only recall ids, union sync of parts, XP 15 shared + 5 bonus, 900 ms finish, kinds mix rules, pilot eng.gridbasics; merged |
| 2026-12-10 | Calc rewrite eng.transformers bank | sonnet | 50 | 12 min | 224k | done: 24 calc items to 2, 21 items replaced; review next |
| 2026-12-10 | Micro-lessons design (fill-in) | opus | 51 | 9 min | 249k | see line above |
| 2026-12-10 | Calc rewrite eng.power bank | sonnet | 70 | 16 min | 317k | done: 15 counted (+11 hidden) calc items to 2; review next |
| 2026-12-10 | Calc rewrite eng.fluids bank | sonnet | 63 | 18 min | 331k | done: 17 counted (+13 hidden) calc items to 2; review next |
| 2026-12-10 | Review transformers calc rewrite | sonnet | 41 | 9 min | 201k | merge after fixes: 5 items too close to lessons rewritten, distractors fixed; calc 1; merged |
| 2026-12-10 | Review power calc rewrite | sonnet | 39 | 6 min | 184k | merge after fixes: b13 stem was 'undefined', b22 made one-step, b15/b27 too close to lessons, b12/b24/b39 facts; calc 2; merged |
| 2026-12-10 | Review fluids calc rewrite | sonnet | 53 | 10 min | 182k | approved after fixes: b13 one step, b39 no sum, b9 lesson example replaced, distractors and key lengths; calc 1; merged. All Engineering banks within the calc cap |
| 2026-12-10 | Write eng.gridplanning bank | sonnet | 45 | 17 min | 336k | done: 40 items, 1 calc, 0 variants; review running |
| 2026-12-10 | Build micro-lessons mechanism | sonnet | 94 | 18 min | 102k | done: micro.js, partfinish, applyPart/settleParts, union sync, checkParts, 70 tests; opus review running |
| 2026-12-10 | Small UI task (home tidy, coming chips, gold note) | sonnet | 69 | 27 min | 209k | done: 5 points, e2e updated; review running |
| 2026-12-10 | Review eng.gridplanning bank | sonnet | 36 | 9 min | 217k | merge after fixes: 11 items rewritten (7 too close to lessons, b5 MV/LV, b24 years, b40 claim); merged |
| 2026-12-10 | Review UI home tidy | sonnet | 45 | 15 min | 127k | approve with fix: 320 px sideways scroll on topic path, shorter coming labels; merged. Stale e2e step 'flair: perfect module check' (checkEntry has no caller) noted |
| 2026-12-10 | Opus review micro-lessons build | opus | 112 | 30 min | 260k | merge after fixes: "null" text in finish moment, part pins now a real guard, split lessons may not keep lesson-level teach, fixture leak; old-client and 3-device merge property tests; e2e/micro.mjs; merged |
| 2026-12-10 | Split gridbasics topic power (micro pilot) | sonnet | 55 | 10 min | 260k | done: 4 lessons in 5-6 parts, 2 retypes, 1 calc kept; opus review running |
| 2026-12-10 | Write eng.flow bank | sonnet | 47 | 15 min | 273k | done: 40 items, 1 calc, 0 variants; review running |
| 2026-12-10 | Review eng.flow bank | sonnet | 51 | 12 min | 254k | rework: 21 of 40 rewritten (echoed lessons); merged |
| 2026-12-10 | Opus review power topic split | opus | 94 | 16 min | 258k | merge after fixes: derivations removed, load film starts at scene 5, questions moved to the part that teaches them, openers, offline film-part bug in lesson.js; merged |
| 2026-12-10 | Split gridbasics topic grid | sonnet | 44 | 10 min | 253k | done: 4 lessons in 4-5 parts, module calc at cap 4; review running |
| 2026-12-10 | Review grid topic split | sonnet | 37 | 5 min | 177k | approve with 3 fixes (path teach gave r0 answer, backbone distractor, nl wording); merged |
| 2026-12-10 | Write eng.quality bank | sonnet | 53 | 19 min | 320k | done: 40 items, 1 calc, per-item difference list; review running |
| 2026-12-10 | Speaking modules design | opus | 29 | 9 min | 194k | done: design, 11 MC questions for Merijn; merged |
| 2026-12-10 | Review eng.quality bank | sonnet | 41 | 11 min | 251k | rework: 12 rewritten, 9 partial (echoed lessons); b20 now tap; merged |
| 2026-12-10 | Split gridbasics topic rules | sonnet | 57 | 13 min | 276k | done: 4 lessons in 5 parts, no retypes, roles film dropped; review running |
| 2026-12-10 | DMAIC live: merge, flow check, renders | sonnet | 86 | 27 min | 208k | done: conflicts resolved, both films flow-checked and rendered; 6 bank copies left (brief forbade bank edits) |
| 2026-12-10 | Fix DMAIC bank copies | sonnet | 31 | 5 min | 148k | done: 6 flagged + 12 number-swaps rewritten; many became num sums, opus review checks calc load |
| 2026-12-10 | Review rules topic split | sonnet | ? | ? | ? | approve with 8 fixes (teach answers in stems, weak distractors, arguable order); merged |
| 2026-12-10 | Opus review DMAIC branch | opus | 143 | 18 min | 348k | merge after fixes: bank sums 12→4 and 10→2, paraphrases, phase pill; merged on local dmaic-ready, waits for film storage decision |
| 2026-12-10 | Build Speaking modules pilot (step 1) | sonnet | ? | ? | 216k | done: speak subject, voicestats, Tempo en de pauze, on-device recognition; opus review running |
| 2026-12-10 | Split + review gridbasics topic congestion | sonnet | 49+? | 15 min+? | 319k+? | sound after fixes: silly distractors, stems echoing teach, scarcity r6 rewritten; merged. Unpinned slots changed kind (scarcity r0, options r0/r1, transition r1): accepted, low risk |
| 2026-12-10 | Opus review Speaking pilot speak.voice topic 1 | opus | 148 | 30 min | 296k | ready after 8 fix commits (voiceLog sync loss, mic races, boot recognition check, medal loop, lint, content); merged |
| 2026-12-10 | Bank pm.agile | sonnet | 27 | 10 min | 252k | 40 items per language, 0 variants, checks green; to review |
| 2026-12-10 | Film cleanup: intros to text, delete list | sonnet | 24+? | 10 min+? | 222k+? | 41 intros to text, 2 kept; delete list 69 films 548 MiB; to opus review |
| 2026-12-10 | Review pm.agile bank | sonnet | 29 | 5 min | 168k | 4 rewritten (echoes), 2 sharpened; merged |
| 2026-12-10 | Bank pm.lead | sonnet | 34 | 12 min | 240k | 40 items per language, 0 variants; to review |
| 2026-12-10 | Review pm.lead bank | sonnet | 52 | 12 min | 252k | 9 echoes rewritten, typed num to tap, option lengths evened (correct longest 0 of 21); merged |
| 2026-12-10 | Opus review film cleanup (first run) | opus | 91 | 12 min | 227k | stopped by Merijn's interrupt; restarted fresh |
| 2026-12-10 | Bank pm.stuck (first run) | sonnet | ? | ? | ? | stopped by interrupt; restarted fresh |
| 2026-12-10 | Bank pm.stuck | sonnet | 40 | 12 min | 275k | 40 items, 4 variants; to review |
| 2026-12-10 | Review pm.stuck bank | sonnet | 30 | 9 min | 226k | 26 of 40 rewritten (echoes of lesson text/examples); merged |
| 2026-12-10 | Bank pm.negotiate | sonnet | 43 | 16 min | 308k | 40 items, 0 variants; to review |
| 2026-12-10 | Bank eng.process | sonnet | 45 | 18 min | 310k | 42 items, 0 calc; to review |
| 2026-12-10 | Review pm.negotiate bank | sonnet | 40 | 15 min | 315k | 30 of 40 rewritten (echoes, option lengths); merged |
| 2026-12-10 | Review eng.process bank | sonnet | 48 | 16 min | 305k | 31 of 42 rewritten (echoes, length cues, trivial order items); 1 calc item; merged |
| 2026-12-10 | Opus review film cleanup (restart) | opus | 89 | 41 min | 202k | ready after fixes: speak.voice intro, Dutch intro fixes, fallback and race e2e, stray null on test start screen; merged with DMAIC |
| 2026-12-10 | Bank pm.outside | sonnet | ? | ? | ? | 42 items; to review |
| 2026-12-10 | Bank eng.maintenance | sonnet | ? | ? | ? | 42 items; to review |
| 2026-12-10 | Review pm.outside bank | sonnet | 34 | 11 min | 235k | 17 rewritten, 6 tidied (fewer echoes than before with the echo definition in the brief); merged |
| 2026-12-10 | Review eng.maintenance bank | sonnet | 45 | 11 min | 259k | 21 rewritten, 7 tidied; merged |
| 2026-12-10 | Bank pm.consult | sonnet | 42 | 16 min | 275k | 42 items; to review |
| 2026-12-10 | Review pm.consult bank | sonnet | 37 | 10 min | 285k | 21 rewritten, 11 tuned, Dutch fixes; merged |
| 2026-12-10 | Bank eng.safety | sonnet | 49 | 18 min | 309k | 40 items; to review |
| 2026-12-10 | Bank eng.mechanics | sonnet | 42 | 22 min | 92k | 40 items; to review |
| 2026-12-10 | Review eng.safety bank | sonnet | 36 | 10 min | 243k | 19 rewritten, length cues removed, testgen test made robust; merged |
| 2026-12-10 | Review eng.mechanics bank | sonnet | ? | ? | ? | 7 rewritten, 6 edited, PMI fact fixed; merged |
| 2026-12-10 | Bank eng.drawings | sonnet | 32 | 13 min | 280k | 40 items; to review |
| 2026-12-10 | Bank eng.improve | sonnet | 65 | 18 min | 332k | 40 items; to review |
| 2026-12-10 | Bank pm.portfolio | sonnet | 41 | 19 min | 341k | 40 items; to review |
| 2026-12-10 | Review pm.portfolio bank | sonnet | ? | ? | ? | 8 rewritten (fewest so far), 2 nl fixes; merged |
| 2026-12-10 | Review eng.drawings bank | sonnet | ? | ? | ? | 31 rewritten (echoes, silly distractors, calc item dropped); merged |
| 2026-12-10 | Review eng.improve bank | sonnet | ? | ? | ? | 10 rewritten, 9 correctness fixes; merged |
| 2026-12-10 | Bank pm.devops (writer) | sonnet | 31 | 13.5 min | 286k | 40 items, checks green, sent to review |
| 2026-12-10 | Review pm.devops bank | sonnet | 13+ (resumed) | 5 min (last run) | 238k | 18 rewritten (echo, select-all from lesson lists, silly distractors); merged |
| 2026-12-10 | Review eng.reliability bank | sonnet | 11+ (resumed) | 6 min (last run) | 298k | 19 rewritten, 9 tidied; merged |
| 2026-12-10 | Review eng.spc bank | sonnet | 20+ (resumed) | 7 min (last run) | 291k | 25 of 42 rewritten, blueprint aligned; merged |
| 2026-12-10 | Bank pm.itproject (writer) | sonnet | 47 | 15.6 min | 295k | 40 items, 3 tap calc items, checks green, sent to review |
| 2026-12-10 | Review pm.itproject bank | sonnet | 46 | 9.5 min | 269k | 14 rewritten (lesson examples, re-asked questions, pitfall distractors); merged |
| 2026-12-10 | Bank eng.lines (writer) | sonnet | 45 | 21.6 min | 340k | 48 items, checks green, sent to review |
| 2026-12-10 | Bank eng.cost (writer) | sonnet | 57 | 22.1 min | 358k | 42 items, 1 calc item, checks green, sent to review |
| 2026-12-10 | Review eng.lines bank | sonnet | 62 | 17.6 min | 329k | 30 of 48 rewritten, blueprint aligned; merged |
| 2026-12-10 | Review eng.cost bank | sonnet | 50 | 17.3 min | 331k | 27 of 42 rewritten; blueprint traps for b20, b21, b34 still to align; merged |
| 2026-12-10 | Bank pm.perform (writer) | sonnet | 38 | 20.2 min | 338k | 40 items, checks green, sent to review |
| 2026-12-10 | Review pm.perform bank | sonnet | 31 | 8.3 min | 255k | 15 rewritten, blueprint aligned; merged |
| 2026-12-10 | Bank eng.itbasics (writer) | sonnet | 57 | 16.6 min | 330k | 40 items, checks green, sent to review |
| 2026-12-10 | Bank eng.joining (writer) | sonnet | 72 | 25.8 min | 162k | 48 items, checks green, sent to review |
| 2026-12-10 | Review eng.itbasics bank | sonnet | 56 | 12.9 min | 284k | 17 rewritten, length cues and key positions fixed, blueprint aligned; merged |
| 2026-12-10 | Bank eng.ot (writer) | sonnet | 40 | 15.5 min | 299k | 42 items, checks green, sent to review |
| 2026-12-10 | Review eng.joining bank | sonnet | 66 | 19.4 min | 91k | 16 rewritten, 11 reworded, 4 kind conversions, lint cleared, blueprint aligned; merged |
| 2026-12-10 | Bank eng.cyber (writer) | sonnet | 51 | 17 min | 337k | 42 items, checks green, sent to review |
| 2026-12-10 | Review eng.ot bank | sonnet | 60 | 19.6 min | 355k | 16 rewritten, ~15 reworded, lint cleared, blueprint aligned; merged |
| 2026-12-10 | Bank eng.industry40 (writer) | sonnet | 47 | 15.7 min | 305k | 40 items, checks green, sent to review |
| 2026-12-10 | Review eng.cyber bank | sonnet | 71 | 15.6 min | 313k | 23 of 42 rewritten, b22/b30 legal items checked against lesson, blueprint aligned; merged |
| 2026-12-10 | Bank eng.machining (writer) | sonnet | 65 | 27.1 min | 171k | 48 items, checks green, sent to review |
| 2026-12-10 | Review eng.industry40 bank | sonnet | 46 | 20 min | 367k | ~30 rewritten, b29 calc order replaced, key positions balanced, lint cleared; merged |
| 2026-12-10 | Bank eng.moulding (writer) | sonnet | 46 | 22.8 min | 98k | 48 items, checks green, sent to review |
| 2026-12-10 | Align eng.cost blueprint | sonnet | 17 | 3.6 min | 133k | all 16 cells aligned to reviewed items; merged |
| 2026-12-10 | Borrowed-film audit (read-only) | haiku | 21 | 5.7 min | 167k | 84 borrowed, 75 keep, 9 drop; list for Merijn |
| 2026-12-10 | Review eng.machining bank | sonnet | 84 | 16.9 min | 350k | 19 rewritten, 9 reworded, lint cleared, blueprint aligned; merged |
| 2026-12-10 | Review eng.moulding bank | sonnet | 56 | 18.2 min | 103k | 15 rewritten, ~20 reworded, length cues fixed in ~35 items, kinds rebalanced; merged |
| 2026-12-10 | Fix stale smoke e2e steps | sonnet | 115 | 42 min | 199k | 5 stale steps fixed (test only), smoke 114 ok; check-screen decision parked; merged |
| 2026-12-11 | Design: split shared films per lesson | opus | 64 | 13.4 min | 259k | design doc, pilot eng.joining.spot, 7 open questions; merged |
| 2026-12-11 | Remove the old module check; micro.mjs in smoke (+ review fixes) | sonnet | 36 | 25.3 min | 166k | merged; smoke ok except the known Spreken height step |
| 2026-12-11 | Review: module check removal | opus | 23 | 2.6 min | 136k | merge; 1 medium (celebration e2e), 2 low; fixed |
| 2026-12-11 | Review: film split step 0 (validator ratchets) | opus | 14 | 2.6 min | 120k | merge after fixes: 2 medium, 3 low |
| 2026-12-11 | Film split step 0: validator ratchets (+ review fixes) | sonnet | 24 | 5.1 min | 157k | merged; 84 lessons, 35 films, 2 start scenes, 3 stale lessons on ratchets; 12 render-pending |
| 2026-12-11 | Debug: Spreken home height smoke step | sonnet | 19 | 5.9 min | 106k | date-dependent (weekend boss card +102 px); smoke step seeded per weekday; merged |
| 2026-12-11 | Film split pilot eng.joining.spot: room, 2 own films, 2 text lessons (+ review fixes) | sonnet | 130 | 30 min | 190k | merged; L1 ~244 s, L2 ~160 s (kit estimate); render next |
| 2026-12-11 | Review: film split pilot | opus | 45 | 6.2 min | 211k | merge after fixes: 2 high (L2 numbers on L1 chart; spoken arithmetic), 3 medium; fixed |
| 2026-12-11 | Render batch: eng.joining.spot, eng.joining.spotwear (nl, en) | sonnet | 23 | 19.7 min | 119k | listen guard PASS x4 (WER 2.6-9.4 %); nl 238 s and 148 s; uploaded, bytes verified |
| 2026-12-11 | Lesson question lint: eng.safety, eng.ot | sonnet | 29 | 8.3 min | 211k | 308 → 69 findings; ~95 questions; merged after review |
| 2026-12-11 | Review: lint eng.safety, eng.ot | sonnet | 21 | 3.9 min | 170k | merge after 6 fixes (two defensible answers, echo, parity) |
| 2026-12-11 | Lesson question lint: eng.cyber, eng.improve | sonnet | 28 | 10 min | 225k | 272 → 2 findings; ~107 questions; merged after review |
| 2026-12-11 | Review: lint eng.cyber, eng.improve | sonnet | 27 | 4.4 min | 170k | merge after 8 fixes (second defensible answers, forced distractors, catchball stem) |
| 2026-12-11 | Lesson question lint: pm.stuck, pm.outside | sonnet | 35 | 10 min | 201k | 286 → 69 findings; ~95 questions; merged after review |
| 2026-12-11 | Review: lint pm.stuck, pm.outside | sonnet | 29 | 6.8 min | 179k | merge after 15 fixes (defensible distractors, nl/en stem mismatch, giveaways) |
| 2026-12-11 | Lesson calc items to reasoning: eng.flow, eng.cost | sonnet | 31 | 10.3 min | 163k | 20 of 30 lessons within the cap; 10 pinned slots wait for the micro split; merged after review |
| 2026-12-11 | Review: calc rewrite eng.flow, eng.cost | sonnet | 27 | 8.3 min | 188k | merge after fixes: keys spread over positions, lengths evened, 2 setups anchored in the lesson, defensible distractors replaced |
| 2026-12-11 | Lesson question lint: pm.consult, pm.negotiate | sonnet | 46 | 15.9 min | 274k | 311 → 1 findings; 108 questions; merged after review |
| 2026-12-11 | Review: lint pm.consult, pm.negotiate | sonnet | 29 | 4.3 min | 211k | merge after 7 fixes (defensible distractors, key length, nl/en term) |
| 2026-12-11 | Lesson question lint: pm.lead, pm.portfolio | sonnet | 27 | 10.1 min | 225k | 310 → 41 findings; 59 questions; merged after review |
| 2026-12-11 | Review: lint pm.lead, pm.portfolio | sonnet | 27 | 4.6 min | 165k | merge after 8 fixes (defensible distractors, nl/en parity) |
| 2026-12-11 | Lesson calc items to reasoning: eng.process, eng.fluids | sonnet | 30 | 6.8 min | 197k | 19 lessons within the cap; 7 pinned wait for the micro split; merged after review |
| 2026-12-11 | Lesson question lint: eng.itbasics, eng.industry40 | sonnet | 30 | 11.7 min | 233k | all findings cleared; 50 questions; merged after review |
| 2026-12-11 | Review: calc rewrite eng.process, eng.fluids | sonnet | 19 | 5.8 min | 154k | merge after 12 fixes (arithmetic made reasoning, key positions, defensible distractors) |
| 2026-12-11 | Review: lint eng.itbasics, eng.industry40 | sonnet | 30 | 7.6 min | 188k | merge after 14 fixes (true statements as distractors, giveaways, stem changes) |
| 2026-12-11 | Lesson question lint: eng.drawings, eng.reliability | sonnet | 36 | 12.4 min | 253k | 189 → 0 findings; ~55 questions; merged after review |
| 2026-12-11 | Review: lint eng.drawings, eng.reliability | sonnet | 24 | 5 min | 162k | merge after 4 fixes (defensible distractors, nl grammar) |
| 2026-12-11 | Lesson calc items to reasoning: eng.transformers, eng.spc | sonnet | 31 | 8.7 min | 188k | 13 lessons within the cap; transformers.principle pinned; merged after review |
| 2026-12-11 | Review: calc rewrite eng.transformers, eng.spc | sonnet | 9 | 1.8 min | 118k | merge after fixes (key positions spread, a number not in the lesson removed, a silly distractor) |
| 2026-12-11 | Lesson question lint: pm.itproject, eng.gridops | sonnet | 41 | 12.2 min | 278k | 237 → 22 findings; 87 questions; merged after review |
| 2026-12-11 | Review: lint pm.itproject, eng.gridops | sonnet | 33 | 6 min | 163k | merge after 10 fixes (defensible distractors, nonsense options, key length) |
| 2026-12-11 | Lesson question lint: eng.process, eng.fluids | sonnet | 32 | 10.7 min | 259k | 136 → 0 findings; 71 questions; merged after review |
| 2026-12-11 | Review: lint eng.process, eng.fluids | sonnet | 23 | 5.7 min | 173k | merge after 6 fixes (defensible distractors, odd-one-out key, stem made specific) |
| 2026-12-11 | Lesson question lint: eng.flow, eng.cost | sonnet | 32 | 8.9 min | 190k | 140 → 0 findings; merged after review |
| 2026-12-11 | Review: lint eng.flow, eng.cost | sonnet | 18 | 4.8 min | 147k | merge after 6 fixes (stem copied a bank item, defensible distractors, key length, nl/en gap) |
| 2026-12-11 | Lesson question lint: eng.transformers, eng.spc | sonnet | 30 | 9.4 min | 195k | 167 → 39 findings (offtopic heuristics left); ~61 questions; merged after review |
| 2026-12-11 | Review: lint eng.transformers, eng.spc | sonnet | 13 | 2.7 min | 120k | merge after 2 fixes (one-sided ppm figure as near-key, a defensible tan delta distractor) |
| 2026-12-11 | Unslop UI/UX audit and plan (plan only, no code) | opus | 71 | 10.1 min | 208k | light slop; 6 phases, 7 decisions for Merijn; plan merged |
| 2026-12-11 | Lesson calc items to reasoning: eng.drawings, eng.reliability | sonnet | 29 | 6.5 min | 196k | 18 lessons cleared; reliability.rcm pinned; merged after review |
| 2026-12-11 | Review: calc rewrite eng.drawings, eng.reliability | sonnet | 15 | 2.3 min | 139k | merge after 3 fixes (missing trigger figure, key echoing stem, a distractor that also proved conformity) |
| 2026-12-11 | Lesson question lint: pm.perform (+ pm.outside, pm.stuck leftovers) | sonnet | 36 | 8.5 min | 213k | pm.perform 105 → 0; outside/stuck leftovers false positives; merged after review |
| 2026-12-11 | Review: lint pm.perform, pm.stuck | sonnet | 13 | 3.9 min | 124k | merge after 4 distractor fixes and 2 nl/en mismatches |
| 2026-12-11 | Second-pass lint: eng.safety, eng.ot, pm.portfolio, pm.lead | sonnet | 23 | 4.8 min | 136k | 16 questions; mostly false positives left; merged after review |
| 2026-12-11 | Review: second-pass lint eng.safety, eng.ot, pm.lead | sonnet | 13 | 5.8 min | 107k | merge after 2 fixes (absolute word in a distractor, an arguably correct pre distractor) |
| 2026-12-11 | Dutch decimal comma in UI numbers (numfmt) | sonnet | 18 | 3.5 min | 113k | shared formatter, i18n args; merged after opus review |
| 2026-12-11 | Head check (read-only) | haiku | 1 | 0.1 min | 84k | done; not needed |
| 2026-12-11 | Review: decimal comma (shared i18n) | opus | 36 | 28 min | 145k | approve with fixes (en calib_fair regression, 4 missed nl spots); full smoke all good |
| 2026-12-11 | Fix practice test intro count (spec.size vs drawn) | sonnet | 31 | 24 min | 120k | draw moved to intro, test added; smoke cut off by time limit; merged after review |
| 2026-12-11 | Review: practice test intro count | sonnet | 17 | 32 min | 104k | merge after 1 fix (failed intro load needed two taps); full smoke all good |
| 2026-12-11 | Film split: pm.devops.pipeline (own film) + fourkeys (text, 2 pictures) | sonnet | 50 | 6 min | 261k | merged after review |
| 2026-12-11 | Review: film split pm.devops | sonnet | 20 | 2 min | 130k | approve after 1 fix (beat s5.4 now says its claim) |
| 2026-12-11 | Film split: pm.agile (forecast, flowsteer, board, wip, flowmetrics own films) | sonnet | 93 | 17 min | 133k | merged after review |
| 2026-12-11 | Review: film split pm.agile | sonnet | 59 | 9 min | 203k | approve after small fixes (unclear antecedents, panel overflow, one point added to wip) |
| 2026-12-11 | Render: pm.devops.pipeline (nl 180 s, en 189 s) | sonnet | 18 | 18.5 min | 98k | guards passed; uploaded and verified by integrator |
| 2026-12-11 | Film split: eng.machining part 1 (processes, cutting, turnfinish, turncell) | sonnet | 104 | 19 min | 107k | partial (milling, drilling, tooling left); merged after review |
| 2026-12-11 | Review: film split eng.machining part 1 | sonnet | 82 | 12.5 min | 300k | approve after fixes (narration matched to scenes, arithmetic removed from readouts, gap-beat cards, card overlap) |
| 2026-12-11 | Micro split: eng.transformers (16 lessons, 4 topics) | sonnet | 73 | 24 min | 357k | 5 parts per lesson, mixed kinds, principle off calc list; merged after opus review |
| 2026-12-11 | Review: micro split eng.transformers | opus | 60 | 17.7 min | 279k | merge after fixes (a wrong percentage, faded examples still asking sums, Duval example giving the answer away, 13 practice checks added, a part moved) |
| 2026-12-11 | UI phase 1 quick wins (quiet buttons, button variants, icons, glosses, scaleX bars, empty chart) | sonnet | 52 | 27 min | 163k | smoke all good; merged after opus review |
| 2026-12-11 | Review: UI phase 1 | opus | 44 | 29 min | 161k | approve; 2 layout fixes (welcome dot spacing, test-screen back button width); full smoke all good |
| 2026-12-11 | Film split: eng.moulding (9 own films, 11 text, 3 ids retired) | sonnet | 194 | 43 min | 230k | merged after review |
| 2026-12-11 | Review: film split eng.moulding | sonnet | 126 | 15 min | 358k | approve after fixes per family (working steps off readouts, gap-beat cards, close-up camera, dead stage code trimmed) |
| 2026-12-11 | Micro split: eng.gridops (16 lessons, 4 topics) | sonnet | 61 | 25 min | 369k | merged after opus review |
| 2026-12-11 | Review: micro split eng.gridops | opus | 49 | 10 min | 245k | pass after small fixes (select-all options spread, recall using example numbers, sums as facts, wording) |
| 2026-12-11 | Film split: eng.machining part 2 (milling, drilling, tooling: 8 films, 4 text) | sonnet | 169 | 34 min | 250k | reviewed, merged |
| 2026-12-11 | Review: eng.machining part 2 film split | sonnet | 117 | 14 min | 353k | spoken sums removed, gap beats fixed, table to 2 cols |
| 2026-12-11 | Micro split: eng.fluids (16 lessons, 4 topics) | sonnet | 61 | 32 min | 113k | reviewed, merged |
| 2026-12-11 | Review: eng.fluids micro split | sonnet | 39 | 15 min | 268k | 15 select-all reordered, fillers rewritten, 2 teach numbers changed |
| 2026-12-11 | Render: pm.agile forecast, flowsteer, board, flowmetrics, wip | sonnet | 33 | 61 min | 110k | 4 rendered and uploaded; wip failed nl listen guard |
| 2026-12-11 | Select-all order rule (validator, ratchet) and lesson fixes in 4 modules | sonnet | 55 | 11 min | 140k | reviewed, merged; 79 bank items on the ratchet |
| 2026-12-11 | Review: select-all order rule | opus | 22 | 7 min | 140k | approved; message language and stale-key test fixed |
| 2026-12-11 | Fix and render pm.agile.wip (nl sentence split) | sonnet | 17 | 22 min | 103k | guards pass, uploaded, bytes verified |
| 2026-12-11 | Film split: eng.joining (bolting, bonding, production: 6 films, 6 text) | sonnet | 194 | 42 min | 355k | reviewed, merged |
| 2026-12-11 | Review: eng.joining film split | sonnet | 40 | 9 min | 309k | spoken sums cut, gap beats fixed, rivets scene 3 trimmed |
| 2026-12-11 | Render: eng.moulding tooling, mouldparts, polymers, fillers | sonnet | 6+ | 19 min after resume | 131k | 3 rendered and uploaded; fillers failed nl listen guard |
| 2026-12-11 | Film split: eng.lines (5 families: 13 films, 9 text) | sonnet | 162 | 46 min | 325k | reviewed, merged |
| 2026-12-11 | Review: eng.lines film split | opus | 135 | 22 min | 96k | note panels drawn, oee_auto beat map fixed, working steps cut |
| 2026-12-11 | Render: eng.moulding machine, screw, warpage, setup, defects | sonnet | 7+ | 63 min after resume | 123k | 4 rendered and uploaded; defects failed nl listen guard |
| 2026-12-11 | Fix and render eng.moulding.fillers and defects | sonnet | 31 | 42 min | 119k | both guards pass, uploaded, bytes verified |
| 2026-12-11 | UI phase 2: type and spacing | sonnet | 14+ | 35 min after resume | 154k | reviewed, merged |
| 2026-12-11 | Review: UI phase 2 | opus | 103 | 58 min | 233k | fold titles sentence case, option padding, test holes closed; smoke same as base |
| 2026-12-11 | Render: 12 eng.machining films | sonnet | 26 | 112 min (incl. limit break) | 138k | all guards pass, uploaded, bytes verified; 2 narration lines reworded |
| 2026-12-11 | Render: 6 eng.joining films | sonnet | 40 | 92 min | 121k | all guards pass (2 nl sentences split), uploaded, bytes verified |
| 2026-12-11 | UI phase 3: result moments | sonnet | 76 | 46 min | 212k | reviewed, merged |
| 2026-12-11 | Review: UI phase 3 | opus | 46 | 36 min | 163k | goal line last, medal on a miss shown quietly, screen-reader score, smoke tightened |
| 2026-12-11 | UI phase 5: map homes and module screen | sonnet | 85 | 23 min | 268k | reviewed, merged |
| 2026-12-11 | Review: UI phase 5 | opus | 79 | 47 min | 211k | bars placed off the drawings, done colour contrast, 5 smoke steps updated |
| 2026-12-11 | UI phase 4: speaking home | sonnet | 73 | 64 min | 225k | reviewed, merged |
| 2026-12-11 | Review: UI phase 4 | sonnet | 22 | 24 min | 126k | course-today style restored; no other loss |
| 2026-12-11 | Render: 13 eng.lines films | sonnet | 47 | 158 min | 134k | all guards pass (plc sentence split), uploaded, bytes verified; kit id regex allows underscore |
| 2026-12-11 | Micro split eng.switchgear | sonnet | 56 | 18 min | 93k | 16 lessons in 4-5 parts, 6 num slots retyped, 0 calc; sonnet review running |
| 2026-12-11 | Review: micro split eng.switchgear | sonnet | 41 | 7 min | 211k | merge after small fixes: a check moved to the part that teaches it, 2 examples ahead of their part, 3 level openers; recall kinds mc+match only (mix lives in checks) |
| 2026-12-11 | UI phase 6: film and match | sonnet | 79 | 34 min | 192k | built; stale smoke film step fixed; reviewed, merged |
| 2026-12-11 | Review: UI phase 6 | opus | 39 | 15 min | 144k | merge after fix: figure give-up race at 9-10 s and leaked bridge listeners; smoke film step fix confirmed correct |
| 2026-12-11 | Micro split eng.power | sonnet | 81 | 30 min | 148k | 16 lessons x 5 parts, 9 slots retyped, 4 calc, lesson-calc-pending cleared for power; reviewed, merged |
| 2026-12-11 | Review: micro split eng.power | sonnet | 44 | 10 min | 240k | merge after fixes: 4 examples/checks ahead of their part, 2 examples repeating a recall question, sync-speed formula moved, 2 order checks, opener |
| 2026-12-11 | Micro split eng.gridplanning | sonnet | 76 | 20 min | 113k | 16 lessons x 5 parts, 4 slots retyped, 4 num, 11 lessons cleared from lesson-calc-pending; reviewed, merged |
| 2026-12-11 | Review: micro split eng.gridplanning | sonnet | 36 | 6 min | 252k | merge after fixes: 2 asks ahead of their part, 3 order checks with swappable steps, key spread, 2 openers; lint unchanged (script counts bank too) |
| 2026-12-11 | Film split step 6b: eng.power.motor, eng.mechanics | sonnet | 139 | 22 min | 254k | 3 own films, 2 text lessons with pictures; reviewed, merged; render next |
| 2026-12-11 | Review: film split step 6b | sonnet | 61 | 6 min | 238k | pass with fixes: spoken sums and repeats cut (stress 182→162 s, strength 289→246 s), motors film moved to part field, opener frame filled, picture heads |
| 2026-12-11 | Film split step 7: energy families | sonnet | 163 | 31 min | 320k | 10 own films (incl. 3 gridbasics trims), installations to text; reviewed, merged; render next |
| 2026-12-11 | Review: film split step 7 | sonnet | 60 | 7 min | 223k | approve with small fixes: 2 spoken number runs, redundancy connector, ATR85 reading, a weakened assert restored |
| 2026-12-11 | Film split step 6a: eng.maintenance.failure, eng.quality.tolerance, eng.quality.spc | sonnet | 132 | 29 min | 347k | 5 own films, 4 text lessons with pictures; reviewed, merged; render next |
| 2026-12-11 | Review: film split step 6a | sonnet | 95 | 11 min | 338k | approved with fixes: spoken sums cut, 15 card overlaps fixed; condition film still ~2x the design length |
| 2026-12-12 | Trim film eng.maintenance.condition | sonnet | 35 | 7 min | 180k | 237 s to 186 s, all 14 points kept, 2 overlaps fixed; merged |
| 2026-12-12 | Render: eng.power.motors, eng.mechanics.stress, strength | sonnet | 23 | 57 min | 116k | all guards pass, no sentence changed; uploaded, bytes verified |
| 2026-12-12 | Render: eng.maintenance.condition, eng.quality.variation, capability | sonnet | 33 | 62 min | 120k | all guards pass, no sentence changed; uploaded, bytes verified |
| 2026-12-12 | Render: eng.quality.spc, eng.spc.tampering, eng.switchgear.devices | sonnet | 34 | 71 min | 113k | all guards pass, no sentence changed; uploaded, bytes verified |
| 2026-12-12 | Render: eng.switchgear.protection, selectivity, eng.gridbasics.load | sonnet | 23 | 55 min | 105k | all guards pass (1 selectivity sentence split); uploaded, bytes verified |
| 2026-12-12 | Render: 4 eng.gridplanning films (loadflow, redundancy, flex, storage) | sonnet | 76 | 171 min | 141k | all guards pass (2 nl sentences split); 2 container restarts, renders redone; uploaded, bytes verified |
| 2026-12-12 | Render: eng.gridbasics.path, congestion | sonnet | 25 | 51 min | 108k | all guards pass, no sentence changed; uploaded, bytes verified |
| 2026-12-12 | Render: eng.joining.arc, metallurgy (transformers.principle skipped: stale build assert) | sonnet | 44 | 36 min | 132k | guards pass (1 arc nl sentence split); uploaded, bytes verified |
| 2026-12-12 | Render: eng.moulding.cavities, cooling, cycle | sonnet | 33 | 39 min | 124k | all guards pass, no sentence changed; uploaded, bytes verified |
| 2026-12-12 | Fix stale film eng.transformers.principle | sonnet | 23 | 3 min | 122k | s4 formula replaced by the micro-split wording, asserts updated; reviewed, merged; render next |
| 2026-12-12 | Review: eng.transformers.principle fix | sonnet | 24 | 4 min | 137k | sound; spoken sums in s7 and s9 removed, s4 repeat reworded, s5 sentence split |
| 2026-12-12 | Render: eng.transformers.principle | sonnet | 15 | 18 min | 102k | guards pass, no sentence changed; uploaded, bytes verified; render-pending now empty |
| 2026-12-12 | Clarity standard + rewrite eng.gridbasics topic power | opus | 63 | 17 min | 284k | done: standard, dangling-ref validator rule, 3 of 4 lessons rewritten (load film-frozen) |
| 2026-12-12 | Review clarity standard + power topic | sonnet | 14 | - | - | ready; fixed typo, grammar, an order step, rule 1 and rule 6 slips (ae2b731) |
| 2026-12-12 | Clarity rewrite eng.gridbasics topic congestion | sonnet | 39 | 9 min | 213k | done; congestion lesson film-frozen (questions and terms only) |
| 2026-12-12 | Clarity rewrite eng.gridbasics topic grid | sonnet | 40 | 13 min | 235k | done; path film-frozen (questions and terms only); lint baseline lowered |
| 2026-12-12 | Why design (unslop) with mockups | opus | 26 | 5 min | 163k | done; recommends B (why as lead line + optional unfold) |
| 2026-12-12 | Review clarity topic congestion | sonnet | 30 | 6 min | 168k | ready; fixed Netcode→Systeemcode, solar growth figure, faded example logic; film-pinned congestion text left for rebuild |
| 2026-12-12 | Clarity rewrite eng.gridbasics topic rules | sonnet | 39 | 13 min | 246k | done; no film, lint lowered |
| 2026-12-12 | Review clarity topic rules | sonnet | 29 | 4 min | 161k | ready; removed unverified outage minutes, fixed tariff date, GOTORK claim, dangling text |
| 2026-12-12 | Review clarity topic grid | sonnet | 27 | 9 min | 162k | path film-pinned (not ready there); levels, balance, backbone fixed and fact-checked |
| 2026-12-12 | Help ladder design ('Snap ik niet' andon + AI ask) | opus | 30 | - | - | done; doc + 9 mockups, 8 decisions for Merijn |
| 2026-12-12 | Build why lead line (B) + power topic whys | sonnet | 35 | 8 min | 199k | done; checkWhy, ratchet 112 lessons |
| 2026-12-12 | Review why build | opus | 22 | - | - | ready; content fixes (jargon, repeats, whyMore trimmed), ratchet cap test, e2e widened |
| 2026-12-12 | Build AI ask backend (edge function, migration; not deployed) | sonnet | 30 | 6 min | 217k | built; opus security review running |
| 2026-12-12 | Build 'Snap ik niet' andon + simpler texts (voltage) | sonnet | 43 | 7 min | 198k | done |
| 2026-12-12 | Review 'Snap ik niet' andon (storage, sync) | opus | 33 | - | - | approved after fixes: taps lost on ids with underscores, cap tie order, two simpler texts corrected |
| 2026-12-12 | Security review AI ask backend | opus | 42 | 8 min | 228k | safe behind kill switch after fixes: errors that cost money now count, worst-case bound, pending expiry, UTC cap month, scoped revoke, delete rules, no account link in usage |
| 2026-12-12 | Build AI ask client control | sonnet | 31 | 6 min | 184k | built on ask-client; held until deploy (Merijn: tomorrow) |
| 2026-12-12 | Speaking items: bankless test rows, module drills + coming topics, speak reviews in dueFor | sonnet | 39 | 7 min | 158k | done |
| 2026-12-12 | Review speaking items | sonnet | 15 | - | - | approved after fix: speak home reviews row now starts the due course questions |
| 2026-12-12 | Why moved under the text as a fold 'Waarom werkt het zo?' | sonnet | 13 | 2 min | 120k | done; gist bold again, cap 40 words / 3 sentences |
| 2026-12-12 | Power topic: whys as mechanism, simpler for every block (basics, load, voltage, profile) | sonnet | 29 | 12 min | 177k | done; beer-foam picture replaced |
| 2026-12-12 | Simpler texts for 12 gridbasics lessons (110 blocks) | sonnet | 18 | 11 min | 200k | done; review running |
| 2026-12-12 | Voice topic 2 (Toonhoogte en melodie) build | sonnet | 52 | 15 min | 260k | done |
| 2026-12-12 | Review voice topic 2 + whys as mechanism, fact-check | sonnet | 22 | 5 min | 163k | ready after fixes; merged v630 |
| 2026-12-12 | Review simpler texts for 12 gridbasics lessons | sonnet | 19 | 9 min | 189k | 38 texts fixed per language (wrong-way pictures, overclaims, terms); merged v632 |
| 2026-12-12 | Mechanism whys for 12 gridbasics lessons | sonnet | 17 | 10 min | 180k | done; review running |
| 2026-12-12 | Review gridbasics mechanism whys | sonnet | 20 | 7 min | 147k | 22 whys fixed (sea-cable capacitance, public ownership, hospital exemption); integrator softened teach 'are exempt' to 'can be exempt' |
| 2026-12-12 | pm.consult as micro lessons (clarity, why, simpler) | sonnet | 76 | 34 min | 123k | done; review running |
| 2026-12-12 | pm.portfolio as micro lessons (clarity, why, simpler) | sonnet | 78 | 36 min | 165k | done; review running |
| 2026-12-12 | Review pm.consult micro lessons | sonnet | 39 | 11 min | 214k | fixes: 2 wrong answer keys, a wrong-way simpler, pronouns, distractors; integrator corrected the payment-term date to 1 July 2022 (older contracts 2023) |
| 2026-12-12 | Review pm.portfolio micro lessons | sonnet | 41 | 9 min | 208k | fixes: CD3 plumber picture pointed the wrong way, saturation picture, CD3 example date, pronouns |
| 2026-12-12 | pm.approach as micro lessons (clarity, why, simpler) | sonnet | 93 | 46 min | 242k | done; review running |
| 2026-12-12 | pm.intake as micro lessons (clarity, why, simpler) | sonnet | 96 | 44 min | 181k | done; review running |
| 2026-12-12 | Review pm.intake micro lessons | sonnet | 32 | 8 min | 221k | 7 simpler pictures and 10 whys fixed, pronouns; MORE PIES wording not verifiable online (Merijn's source: Order Out of Chaos) |
| 2026-12-12 | Review pm.approach micro lessons | sonnet | 39 | 10 min | 247k | 8 simpler pictures, 2 whys, 4 facts (PRINCE2 stages, Lean phases), pronouns |
| 2026-12-12 | pm.analyse as micro lessons (clarity, why, simpler) | sonnet | 79 | 39 min | 195k | done; review running |
| 2026-12-12 | pm.measure as micro lessons (clarity, why, simpler) | sonnet | 96 | 42 min | 160k | done; review running |
| 2026-12-12 | Review pm.analyse micro lessons | sonnet | 26 | 10 min | 170k | 7 whys, 6 simpler pictures, 5 facts (p-value wording, pilot cost, fte), pronouns |
| 2026-12-12 | Review pm.measure micro lessons | sonnet | 28 | 10 min | 189k | 8 simpler pictures, 3 whys, Hawthorne softened (Levitt and List), 1.5 sigma shift as convention, AIAG wording |
| 2026-12-12 | pm.run as micro lessons (clarity, why, simpler) | sonnet | 94 | 42 min | 190k | done; review running |
| 2026-12-12 | pm.plan as micro lessons (clarity, why, simpler) | sonnet | 99 | 46 min | 211k | done; review running |
| 2026-12-12 | Review pm.run micro lessons | sonnet | 60 | - | - | 36 simpler pictures (16 duplicates), 11 whys, faded examples no longer give away pinned recall answers, Arkes and Blumer corrected, pronouns |
| 2026-12-12 | Review pm.plan micro lessons | sonnet | 44 | 13 min | 285k | 81 simpler pictures rewritten (duplicates, number words, wrong-way 100% rule picture), 3 whys, spread r0 retyped |
| 2026-12-12 | pm.land as micro lessons | sonnet | 94 | 43 min | 193k | 16 lessons, 57 parts, whys and simpler texts, 2 new recall items; review started |
| 2026-12-12 | pm.close as micro lessons | sonnet | 98 | 54 min | 247k | 16 lessons, 67 parts, whys and simpler texts, appended recalls; review started |
| 2026-12-12 | Review pm.land micro lessons | sonnet | 43 | 14 min | 285k | 41 simpler pictures rewritten (duplicates, number words), 4 whys, Kotter verified, Mann and AAR splits softened, Ohno quote hedged |
| 2026-12-12 | pm.formats as micro lessons | sonnet | 94 | 45 min | 256k | 16 lessons, 76 parts, 96 whys and simpler texts, 4 examples no longer reveal recall answers; review started |
| 2026-12-12 | Review pm.close micro lessons | sonnet | 76 | 21 min | 352k | 22 simpler number words, 8 duplicate pictures, 9 questions that repeated examples, 2 recall/pre duplicates, facts checked (run-chart rules, NPS, DiD) |
| 2026-12-12 | eng.mechanics as micro lessons | sonnet | 110 | 50 min | 249k | 16 lessons, 85 parts, whys and simpler texts, 6 pinned slots retyped, 4 calc items; review started |
| 2026-12-12 | Review pm.formats micro lessons | sonnet | 43 | 13 min | 258k | 32 simpler pictures rewritten (duplicates, quantities), 6 whys, 1-2-4-All timing to 12 min, consent distractor, match duplicate |
| 2026-12-12 | Review eng.mechanics micro lessons | sonnet | 45 | 14 min | 276k | 17 duplicate pictures, 5 recalls that repeated teach or examples, 5 long keys evened, Marin surface factor to 10-30%, derived sums stated as facts |
| 2026-12-12 | eng.machining as micro lessons | sonnet | 112 | 49 min | 356k | 24 lessons, 115 parts, 103 whys and simpler texts, 6 pinned slots retyped, 4 calc items; review started |
| 2026-12-12 | Review eng.machining micro lessons | sonnet | 70 | 27 min | 195k | ~70 long keys evened, ~45 weak distractors, ~25 recalls that repeated pre or examples, 5 non-pinned examples turned from sums to judgements, pictures and generic hij |
| 2026-12-12 | eng.process as micro lessons | sonnet | 82 | 45 min | 261k | 16 lessons, 63 parts, 80 whys and simpler texts, 6 pinned slots retyped, 4 calc items; review started |
| 2026-12-12 | Review eng.process micro lessons | sonnet | 44 | 17 min | 346k | 5 repeated recall/pre, ~12 long keys, 9 duplicate pictures, 7 facts (pinch dTmin, scheduling 9 h, milk powder rate) |
| 2026-12-12 | eng.drawings as micro lessons | sonnet | 87 | 51 min | 258k | 16 lessons, ~75 parts, 80 whys and simpler texts, 2 pinned slots retyped, 4 calc items; review started |
| 2026-12-12 | Review eng.drawings micro lessons | sonnet | 60 | 17 min | 353k | 16 long keys, 11 simpler texts (8 duplicates, reversed cistern and Fahrenheit pictures), 6 repeated questions, MOC defined, facts checked |
| 2026-12-12 | eng.joining as micro lessons | sonnet | 102 | 59 min | 91k* | 24 lessons, 121 parts, whys and simpler texts, 4 pinned slots retyped, 4 calc items, lint down; review started |
| 2026-12-12 | Review eng.joining micro lessons | sonnet | 65 | 24 min | 129k | radiography flaw-orientation physics fixed, ~60 questions reworked (~25 repeats), ~35 simpler and whys, 4 sums to judgements, lint length 22 to 0 |
| 2026-12-12 | eng.switchgear whys and simpler texts | sonnet | 94 | 32 min | 131k | 80 whys and simpler texts, ~14 repeated questions, ~20 distractors, F-gas wording; review started |
| 2026-12-12 | Review eng.switchgear whys and simpler | sonnet | 8 after resume | 4 min after resume | 215k | 8 edits: generic hij, reversible coupler picture, NEN 3840 stem, arguably-true SF6 distractor; F-gas putting-into-operation wording confirmed |
| 2026-12-12 | eng.transformers whys and simpler texts | sonnet | 29 after resume | 8 min after resume | 111k | 81 whys and simpler texts, pointers removed, parallel-operation uk condition added, ~15 keys balanced, 18.5 h fact; review started |
| 2026-12-12 | Review eng.transformers whys and simpler | sonnet | 56 | 20 min | 359k | 5 pictures (duplicates, wrong loudspeaker physics), ~50 keys evened, ~9 repeated questions, distractors, Ecodesign and IEC 60076-7 checked |
| 2026-12-12 | eng.power whys and simpler texts | sonnet | 57 | 21 min | 347k | 81 whys and simpler texts, 6 repeated questions, compressed-air example fixed (10x), absolute distractors; review started |
| 2026-12-12 | Review eng.power whys and simpler | sonnet | 33 | 10 min | 225k | reversed slip picture and false harmonics picture replaced, 5 whys, motorpolicy key, Stedin tariff confirmed, unconfirmed start date dropped |
| 2026-12-12 | eng.fluids whys and simpler texts | sonnet | 49 | 24 min | 116k | 82 whys and simpler texts, 4 pointers, 4 overstated claims, 11 questions; review started |
| 2026-12-12 | Review eng.fluids whys and simpler | sonnet | 21 | 7 min | 176k | reversed steam-trap float picture, 4 weak pictures, 4 whys (throttle physics, cube law), en naturalness, flash 13% checked |
| 2026-12-12 | eng.moulding as micro lessons | sonnet | 49 after resume | 25 min after resume | 118k | 24 lessons, 106 parts, whys and simpler texts, 3 pinned slots retyped, 4 calc items, lint length 68 to 3; review started |
| 2026-12-12 | Review eng.moulding micro lessons | sonnet | 54 | 19 min | 91k | 10 pictures, 5 whys, ~40 repeated questions, 2 examples to stated facts, scientific curve data slip, lint lowered |
| 2026-12-12 | eng.gridops whys and simpler texts | sonnet | 52 | 24 min | 356k | 80 whys and simpler texts, 10 pointers, ~22 keys, 9 off-topic distractors, 6 repeated questions; review started |
| 2026-12-12 | Review eng.gridops whys and simpler | sonnet | 70 | 13 min | 264k | FIXED: reversed auction picture, 4 duplicate subjects, unsourced CSC/Enexis claims softened, repeated pre replaced; €55 key confirmed |
| 2026-12-12 | pm.stuck as micro lessons | sonnet | 108 | 43 min | 275k | DONE: 16 lessons split (4-5 parts), 80 whys and simpler per language, pointers glossed, facts hedged |
| 2026-12-12 | Review pm.stuck micro lessons | sonnet | 50 | 12 min | 294k | FIXED: reversed laundry picture, many repeated subjects, number words, grammar, bank near-copies, key lengths; facts confirmed |
| 2026-12-12 | eng.gridplanning whys and simpler texts | sonnet | 98 | 44 min | 192k | DONE: 80 whys and simpler per language, dangling pointers removed, ~60 questions rewritten |
| 2026-12-12 | Review eng.gridplanning whys and simpler | sonnet | 70 | 20 min | 361k | FIXED: 9 pictures, 12 questions (arguably-correct distractors, repeats, a wrong sum), unconfirmed CSC/GTO/2019/2024 claims softened; film-pinned flex CSC sentence and Netcode claim need a re-render |
| 2026-12-12 | Task 15 step 1: performance management subject research | sonnet | 29 | 5 min | 157k | DONE: 3 fields, 8 modules, 27 topics, 38 sources; 6 MC decisions for Merijn |
| 2026-12-12 | pm.lead as micro lessons | sonnet | 114 | 50 min | 259k | DONE: 16 lessons split (5 parts), 80 whys and simpler per language, pointers glossed, teams/stages hedged |
| 2026-12-12 | Review pm.lead micro lessons | sonnet | 53 | 15 min | 307k | FIXED: 8 misleading pictures, 8 repeated subjects, 11 NL generic hij, 4 arguably-correct runner-ups, key lengths, order items missing teach steps; Kim Scott and slow-exhale softened; MORE PIES flagged for Merijn |
| 2026-12-12 | Task 15: performance management subject design | opus | 35 | 7 min | 199k | DONE: design doc, REHOMED table plus idempotent rehomePerf normaliser, 9 MC decisions for Merijn |
| 2026-12-12 | pm.negotiate as micro lessons | sonnet | 84 | 27 min | 163k | DONE: 16 lessons split (3-5 parts), whys and simpler per block, 2 practice per lesson, claims softened |
| 2026-12-12 | Review pm.negotiate micro lessons | sonnet | 54 | 16 min | 328k | FIXED: restored sourced umbrage sentence, 6 practice items moved after their teach, repeated and non-holding pictures, recall leaks and duplicates, Sun Tzu removed |
| 2026-12-12 | pm.outside as micro lessons | sonnet | 87 | 33 min | 91k | DONE: 16 lessons split (5 parts), 80 whys and simpler per language, r4 and 2 practice per lesson, recall keys pinned |
| 2026-12-12 | Review pm.outside micro lessons | sonnet | 81 | 21 min | 106k | FIXED: MORE PIES restored to the book's version, Pfeffer restored, rule 9 remap in all 16 lessons, 9 r4 leaks/repeats replaced, all nl simpler texts rewritten in natural Dutch, Dunning-Kruger critique added |
| 2026-12-12 | pm.scaled as micro lessons | sonnet | 92 | 34 min | 187k | DONE: 16 lessons split (4-5 parts), whys and simpler per block, 2-3 recalls added per lesson, bank b34 LeSS fix |
| 2026-12-12 | Review pm.scaled micro lessons | sonnet | 48 | 10 min | 251k | FIXED: bank b34 stem matches LeSS attendees, 2 rule-9 moves, repeated and non-holding pictures, key lengths, generic he; Portfolio Kanban and Putta softened |
| 2026-12-12 | pm.agile as micro lessons | sonnet | 84 | 32 min | 171k | DONE: 16 lessons split (4-5 parts), whys and simpler per block, r4 and c0 per lesson, film-pinned teach kept |
| 2026-12-12 | Review pm.agile micro lessons | sonnet | 92 | 21 min | 108k | FIXED: 2 film parts moved per captions, Poppendieck year corrected, 4 bank near-copies replaced, number words and wrong pictures, scrumfail research meaning restored; Weinberg film line flagged |
| 2026-12-12 | pm.devops as micro lessons | sonnet | 113 | 45 min | 195k | DONE: 16 lessons split (4-5 parts), whys and simpler per block, 6 recalls per lesson, pinned number givens changed, DORA grouping updated |
| 2026-12-12 | Review pm.devops micro lessons | sonnet | 72 | 14 min | 356k | FIXED: 6 pinned answers moved away from parts whose example stated them, 9 repeated and 2 wrong pictures, number words, arguable distractors, DORA 2023 low share 18%; lint drop confirmed real |
| 2026-12-13 | pm.itproject as micro lessons | sonnet | ? + 14 | ? + 7 min | ? + 186k | DONE: 16 lessons split (3-5 parts), whys and simpler per block, r4-r6 per lesson, leaking givens changed, Oracle and Hershey claims fixed (resumed after usage limit) |
| 2026-12-13 | Review pm.itproject micro lessons | sonnet | 58 | 11 min | 294k | FIXED: roles and change answers restored with new givens, 4 examples moved so no part leaks its own answer, migration order and ask moves, repeated pictures, key lengths; Hershey, ISTQB, DSDM, GDPR art. 28 confirmed |
| 2026-12-13 | eng.quality as micro lessons | sonnet | ? + 34 | ? + 26 min | ? + 310k | DONE: 16 lessons split (6 parts), whys and simpler per block, calcs cut to 4 (max 1 per lesson), retyped slots recorded, 4 facts softened (resumed after usage limit) |
| 2026-12-13 | Review eng.quality micro lessons | sonnet | 78 | 17 min | 345k | FIXED: wrong flatness key, spc r0 concept restored, 5 bank near-copies, 10 repeated pictures, answer-position skew, Bender and ASME softened; film captions flagged |
| 2026-12-13 | eng.flow as micro lessons | sonnet | ? + 60 | ? + 32 min | ? + 342k | DONE: 16 lessons split (4-5 parts), whys and simpler per block, calcs to 4 pinned, 7 retyped slots, 3 shared tests adapted (was the unsplit fixture module) (resumed after usage limit) |
| 2026-12-13 | Review eng.flow micro lessons and shared tests | opus | 85 | 20 min | 333k | FIXED: 3 shared tests made independent of live unsplit modules (8 mutations proven caught), 10 bank near-copies, example leaks, teaching order, wrong distractors, 6 repeated pictures, OEE and Shingo wording |
| 2026-12-13 | eng.maintenance as micro lessons | sonnet | ? + 120 | ? + 49 min | ? + 300k | DONE: 16 lessons split (5 parts), whys and simpler per block, calcs to 4, 4 retyped slots, SMRP/Palmer/wrench-time claims softened (resumed after usage limit) |
| 2026-12-13 | Review eng.maintenance micro lessons | sonnet | 64 | 18 min | 361k | FIXED: metrics r0 leak, tpm r0 asked before its teaching, 36 repeated pictures rewritten, key lengths and positions, Palmer ratio corrected to 1 per 20-30, Nippondenso softened; P-F film flagged |
| 2026-12-13 | eng.safety as micro lessons | sonnet | 81 | 39 min | 175k | DONE: 16 lessons split (5 parts), whys and simpler per block, 2 numeric items left, pointers glossed, NEN 3140 / arc flash / Hudson claims softened |
| 2026-12-13 | Review eng.safety micro lessons | sonnet | 45 | 17 min | 284k | FIXED: 10 safety issues (false proof-of-dead picture, lawn-path shortcut, guard pictures, arc-flash zones, bridging wording), 5 asks moved after their teaching, key lengths, bank near-copy; art. 29 and HVBG softened |
| 2026-12-13 | eng.improve micro lessons (16 lessons) | sonnet | 110 | 45 min | 206k | DONE: 16 lessons split, 4 calcs kept, lint 0, kaizen claim softened |
| 2026-12-13 | Review eng.improve micro lessons | sonnet | 74 | 14 min | 352k | DONE: ~40 generic he fixed, 2 rule-9 moves, 1 bank near-copy, 5 picture repeats, 7 key lengths, 4 facts softened |
| 2026-12-13 | eng.spc micro lessons (16 lessons) | sonnet | 176 | 59 min | 271k | DONE: 16 lessons split, 4 calcs kept, 12 retyped, lint 0, 3 citations softened |
| 2026-12-13 | Review eng.spc micro lessons | sonnet | 73 | 17 min | 318k | DONE: 80 nl simplers made natural, 5 picture repeats, 2 physics fixes, 6 generic he, ~16 question fixes, 2 calcs made one-step |
| 2026-12-13 | eng.reliability micro lessons (16 lessons) | sonnet | ? + 119 | ? + 44 min | ? + 318k | DONE: 16 lessons split, 4 calcs kept, 3 pinned retyped, outage figures updated to 2024 |
| 2026-12-13 | Review eng.reliability micro lessons | sonnet | 106 | 30 min | 141k | DONE: ~30 simplers, 5 pronouns, ~25 questions, 6 arithmetic mc made concept, Abernethy/pooling softened |
| 2026-12-13 | eng.cost micro lessons (16 lessons) | sonnet | 159 | 57 min | 349k | DONE: 16 lessons split, 4 calcs kept, 8 pinned retyped, 6 claims softened |
| 2026-12-13 | Review eng.cost micro lessons | sonnet | 82 | 21 min | 131k | DONE: 80 nl simplers natural, ~15 pictures, 6 arithmetic to concept, 3 order fixes, 15 key lengths, RJ 220 dropped |
| 2026-12-13 | eng.itbasics micro lessons (16 lessons) | sonnet | 98 | 38 min | 317k | DONE: 16 lessons split, 4 calcs kept, 5 retyped to mc, Windows ESU claim open |
| 2026-12-13 | Review eng.itbasics micro lessons | sonnet | 57 | 15 min | 305k | DONE: 3 calcs to concept, 3 leaks, 5 key lengths, 2 pronouns, 16 simpler rewrites, Windows ESU confirmed |
| 2026-12-13 | eng.lines micro lessons (24 lessons) | sonnet | 188 | 71 min | 211k | DONE: 24 lessons split, 4 calcs (pinned), lint baseline lowered, ISO/TS 15066 claim softened |
| 2026-12-13 | Review eng.lines micro lessons | sonnet | 94 | 40 min | 181k | DONE: 101 nl simplers natural, ~15 question moves, 7 arithmetic to concept, keys rebalanced, ~30 key lengths, 2 bank near-copies, 5 rules of thumb softened |
| 2026-12-13 | eng.ot micro lessons (16 lessons) | sonnet | 116 | 54 min | 365k | DONE: 16 lessons split, 4 calcs kept, 8 to concept, Windows/NIS2/S7 claims softened |
| 2026-12-14 | Look Task 2: tokens, Figtree, thin line | sonnet | 35 | 31 min | 136k | DONE: light tokens, Figtree, no uppercase labels, 2 px bars |
| 2026-12-14 | Look Task 3: Ken the wolf with a bubble | sonnet | 57 | 12 min | 200k | DONE: painted wolf, bubble, kenIntro, no learner-facing Andon |
| 2026-12-14 | Look Task 4: lesson part line | sonnet | 21 | 8 min | 115k | DONE: 2 px line, petrol dot, "2 of 5" (key partLine; partOf was taken) |
| 2026-12-14 | Look Task 8: look back and Ken's medal | sonnet | 40 | 7 min | 174k | DONE: look-back card per level test, ken medal with backfill |
| 2026-12-14 | Review look wave 1 (tasks 1-4, 8) | opus | 29 | 4 min | 169k | DONE: Ken medal backfill never ran for old learners (fixed), ken before titles, one wolf on module screen; medal list not built yet |
| 2026-12-14 | Look Task 5: the view at lesson end | sonnet | 34 | 9 min | 163k | DONE: mountain with route dots, wolf in corner, one button, rest behind More |
| 2026-12-14 | Look Task 6: home, where you stand | sonnet | 35 | 9 min | 158k | DONE: standing panel with four levels, Continue card with Ken |
| 2026-12-14 | Look Task 7: e2e/look.mjs, Ken in medal list, tracked labels | sonnet | 43 | 11 min | 167k | DONE: 20 screens ok at 390/320 light/dark |
| 2026-12-14 | Final review look branch (tasks 1-8) | opus | 28 | 4 min | 153k | DONE: no must-fix; walked line now counts parts done, unused bubble option dropped |
| 2026-12-14 | Builder check, badges design | opus | 15 | 3 min | 126k | 7 questions, all settled as Claude's calls |
| 2026-12-14 | Badges Task 1: catalogue, rules, strings | sonnet | 15 | 4 min | 143k | DONE: 16 tests added, merged |
| 2026-12-14 | Badges Task 2: sync | sonnet | 7 | 4 min | 95k | DONE: 3 tests, merged |
| 2026-12-14 | Badges Task 3: unlock events | sonnet | 20 | 4 min | 129k | DONE: hooks + toast, merged |
| 2026-12-14 | Badges Task 4: shelf UI | sonnet | 26 | 7 min | 158k | DONE: 14 tests, merged |
| 2026-12-14 | Review badges Tasks 1-2 | opus | 15 | 1 min | 114k | 1 must-fix (intro counted twice) + 4 should-fix, all fixed |
| 2026-12-14 | Review badges Task 3 | sonnet | 5 | 0.5 min | 99k | no must-fix; rule badges on speaking screens fixed |
| 2026-12-14 | Final review badges | opus | 26 | 3 min | 153k | 2 must-fix (parts silent, look back rule) + 2 should-fix, all fixed |
| 2026-12-16 | Builder check, lesson reel design | opus | — | — | — | 7 questions + 4 gaps, all settled as Claude's calls |
| 2026-12-16 | Lesson reel Task 2, inline quiz mode | sonnet | — | — | — | done, 6 tests, merged |
| 2026-12-16 | Lesson reel Task 1, card logic | sonnet | 9 | 2.6 min | 111k | done, 12 tests, merged |
| 2026-12-16 | Lesson reel Task 3, pager | sonnet | 11 | 4.5 min | 122k | done, 16 tests, merged |
| 2026-12-16 | Lesson reel Task 4, reel in lesson screen | sonnet | 68 | 18 min | 269k | done, 8 tests, e2e ok; review pending |
| 2026-12-16 | Lesson reel review and fixes | opus | 40 | 9 min | 172k | 1 must (answered row) + 3 should fixed, 3 nits left |
| 2026-12-18 | The World subject design | opus | — | — | — | design written, 9 MC decisions for Merijn |
| 2026-12-18 | Review eng.ot micro lessons | sonnet | — | — | — | ESU date restored, NL parity, ~30 asks moved to the right part; merged |
| 2026-12-18 | Lint pass: lesson questions in 9 modules | sonnet | 56 | 14.5 min | 223k | ~85 questions reworded; absolute/echo/length to 0 in scope; review running |
| 2026-12-18 | eng.industry40 micro lessons (16 lessons) | sonnet | 55 | 28 min | 335k | 16 lessons x 5 parts, 4 calcs kept; review running |
| 2026-12-18 | Review lint pass | sonnet | 24 | 4.8 min | 184k | 11 small fixes; merged |
| 2026-12-18 | eng.cyber micro lessons (16 lessons) | sonnet | 67 | 31 min | 320k | 16 lessons x 5 parts, 4 calcs kept; review running |
| 2026-12-18 | Review eng.industry40 micro lessons | sonnet | 64 | 13 min | 263k | 1 calc to tap, 13 longest-answer fixes, positions rebalanced, he/hij removed; merged |
| 2026-12-18 | Review eng.cyber micro lessons | sonnet | 71 | 17 min | 325k | 8 asks moved, 5 answerability fixes, 18 longest-answer fixes, Cbw dates verified; merged |
| 2026-12-18 | Bank/lesson overlap cleanup (queue h) | sonnet | 122 | 48 min | 139k | ~45 bank items rewritten, copy list emptied, 2 spc pres; suspects listed; review running |
| 2026-12-18 | Hard cases design | opus | — | — | — | design + 2 worked cases, 8 MC decisions for Merijn |
| 2026-12-18 | Speaking voice topics 3 and 4 (8 lessons) | sonnet | 49 | 28 min | 325k | breath + clarity topics, 10 voice parts; opus review running |
| 2026-12-18 | Review bank overlap rewrites | sonnet | 57 | 14 min | 253k | 15 fixes, merged v732 |
| 2026-12-18 | Film round step 1: fix scripts | sonnet | 119 | 25 min | 254k | 8 items fixed, 12 films pending render; sonnet review running |
| 2026-12-18 | Review voice topics 3 and 4 | opus | 51 | 11 min | 254k | 8 fixes (hoarseness, dB(A), measure claims), merged v733 |
| 2026-12-18 | Review film round step 1 | sonnet | 24 | 5 min | 148k | approve, 1 fix (quality gist), merged v733 |
| 2026-12-18 | Bank overlap pass 2 (21 suspects) | sonnet | 48 | 10 min | 242k | 10 rewritten, 11 left (different action); review running |
| 2026-12-18 | Review bank overlap pass 2 | sonnet | - | - | - | sound, 1 distractor fix (pm.run b18), merged v734 |
| 2026-12-18 | Balance voice topics 1-2 keys | sonnet | 32 | 7 min | 195k | 41 unique-longest keys to 0, neutral pronouns; review running |
| 2026-12-18 | Write speak.voice bank | sonnet | 34 | 17 min | 268k | 42 items per language, review running |
| 2026-12-18 | Review voice topics 1-2 balance | sonnet | - | - | - | mostly sound, 12 wording fixes, merged v735 |
| 2026-12-18 | Lint pass pm.agile, stuck, outside, portfolio, lead | sonnet | 29 | 7 min | 173k | 189 to 136 findings (rest false positives), review running |
| 2026-12-18 | Review speak.voice bank | sonnet | 44 | 14 min | 233k | about 12 disguised lesson questions replaced, b25 gap to tap, merged v736 |
| 2026-12-18 | Lint pass eng.machining, switchgear, lines, moulding | sonnet | 40 | 13 min | 191k | 261 to 122 findings (rest false positives), review running |
| 2026-12-18 | Review lint pass Projects | sonnet | 20 | 7 min | 132k | 1 partly-true distractor and 1 stem fixed, merged v736 |
| 2026-12-18 | Review lint pass Engineering | sonnet | 16 | 6 min | 145k | 7 partly-true distractors fixed, merged v736 |
| 2026-12-18 | Lint pass eng.ot, transformers, power, maintenance, gridbasics | sonnet | 26 | 5 min | 158k | 79 to 65 findings (rest false positives), review running |
| 2026-12-18 | Lint pass eng.mechanics, safety, gridplanning, joining | sonnet | 20 | 6 min | 166k | about 30 questions, all definition/shortstem gone, review running |
| 2026-12-18 | Review lint pass eng3 | sonnet | - | - | - | approve, 2 distractors fixed |
| 2026-12-18 | Review lint pass eng2 | sonnet | - | - | - | 2 distractors and 1 nl stem fixed, merged v737 |
| 2026-12-18 | Bank lint B: other pm banks and speak.voice | sonnet | 51 | 13 min | 199k | 118 of 139 fixed, 21 false positives; review running |
| 2026-12-18 | Bank lint A: pm.consult, lead, agile, perform | sonnet | 27 | 14 min | 175k | 147 to 24 findings (false positives); review running |
| 2026-12-18 | Bank lint C: 14 Engineering banks | sonnet | 63 | 17 min | 245k | 199 to 0 findings; review running |
| 2026-12-18 | Review bank lint B | sonnet | - | - | - | approve, 2 select-all keys sharpened |
| 2026-12-18 | Review bank lint A | sonnet | - | - | - | 7 fixes (a wrong option made true, loose wording) |
| 2026-12-18 | Review bank lint C | sonnet | - | - | - | about 30 options fixed (wrong options turned true after absolute words were removed) |
| 2026-12-18 | Bank key-length pass (6 banks) | sonnet | 26 | 11 min | 161k | 94 unique-longest keys to 0; review running |
| 2026-12-18 | Review bank key-length pass | sonnet | - | - | - | 4 options made defensible fixed, reverse tells trimmed, merged v739 |
| 2026-12-18 | Film render batch (12 films, nl+en) | sonnet | 37 | 136 min | 132k | 24 guards pass; commit 41f127f on film-render held until Merijn uploads to R2 |
| 2026-12-18 | Lesson key-length eng.lines | sonnet | - | - | - | 74% to 14% unique-longest; stopped after one module, ac4f592 |
| 2026-12-18 | Lesson key-length eng.quality, cost, reliability | sonnet | 21 | 6 min | 174k | 41/35/33% to 13/16/12%, fa56eba |
| 2026-12-18 | Review key-length pass (lines, quality, cost, reliability) | sonnet | - | - | - | 389 entries; 8 fixes (overclaiming keys, a true distractor, a new tell, parity), a6d52b6 |
| 2026-12-18 | Lesson key-length machining, moulding, joining, gridbasics | sonnet | 65 | 22 min | 307k | 56/45/44/34% to 0% unique-longest (overcorrected: review restores to about 15-20%) |
| 2026-12-18 | Review key-length pass (machining, moulding, joining, gridbasics) | sonnet | - | 6+ min | - | meaning restored in shortened keys, colon/hedge tells removed, unique-longest back to 16% per module, 9ea48d6 |
| 2026-12-18 | Lesson key-length pm.stuck, eng.power | sonnet | 28 | 8 min | 142k | 34/29% to 15/16% unique-longest, 94e6706 |
| 2026-12-18 | Overlap leftovers (spc, flow already fixed; improve b12 replaced) and neutral pronouns in 37 en banks | sonnet | 58 | 9 min | 190k | b80c78d; nl banks left (hij mostly for things) |
| 2026-12-18 | Review key-length pm.stuck, eng.power | sonnet | - | - | - | 37 sets; 12 fixes (parity, one partly-true option, intensifiers), 6a1c31a |
| 2026-12-18 | Review overlap leftovers and pronouns | sonnet | 43 | 11 min | 194k | 13 agreement errors fixed, ambiguous they replaced by role nouns, 3 more eng.improve bank items replaced (b18, b19, b22), 087b473 |
| 2026-12-18 | perf.kpis level proposal (doc) | opus | - | - | - | 4 topics x 4 levels, 4 old lessons placed, 3 open points; c722028 |
| 2026-12-18 | Lesson key-length eng.gridplanning, eng.flow | sonnet | 15 | 4 min | 128k | 25/24% to 17/18%, 7c9e4a4 |
| 2026-12-18 | Review key-length gridplanning, flow | sonnet | - | - | - | 8 key fixes (levelling volume restored, vague keys), 5d8d203 |
| 2026-12-18 | Lesson key-length pm.formats, pm.devops | sonnet | 28 | 11 min | 141k | 26/25% to 20/16%, d2f07d9 |
| 2026-12-18 | Review key-length formats, devops | sonnet | - | - | - | 6 fixes in formats (3 distractors made defensible by reason clauses, a lone semicolon, a lost "echt"), d0b28fd |
| 2026-12-18 | Draft perf.kpis meaning, change, drivers (unregistered) | sonnet | 32 | 11 min | 270k | bdc9be1 |
| 2026-12-18 | Draft perf.kpis K2 lead (chain, findlead, predict, activity; unregistered) | sonnet | 38 | 12 min | 287k | fdb51db |
| 2026-12-18 | Draft perf.kpis K1 choose, basket, prune (unregistered) | sonnet | 34 | 13 min | 263k | d9312cc |
| 2026-12-18 | Opus review perf.kpis K1 drafts | opus | - | - | - | 12 fixes (Neely wording, hedged own advice, contradicting line, pre/recall overlap, Dutch terms), 24471b5 |
| 2026-12-18 | Opus review perf.kpis define/tree drafts | opus | - | - | - | 13 fixes (answer-length reverse tell, 4 partly-true options, Deming 1986, pronouns, simpler texts), 57fa20b |
| 2026-12-18 | Opus review perf.kpis lead drafts | opus | - | - | - | 14 fixes (a wrong key, Goodhart/Strathern, HSG254 wording, nonsense distractors, self-contradiction, reverse length tell), 89f6d70 |
| 2026-12-18 | Draft perf.kpis scorecard, dictionary (recommended options) | sonnet | 50 | 10 min | 233k | 18cb91e; Kaplan-Norton 1992 read in full |
| 2026-12-18 | Opus review perf.kpis scorecard, dictionary | opus | - | - | - | 12 fixes (wrong back-reference, weak distractor, owner roles, plant pronoun, word limit), d3b16e8 |
| 2026-12-21 | Map lesson and home UI for the deck plan (read-only) | haiku | 12 | 5m 21s | 120k | done; facts used in the deck plan |
| 2026-12-21 | Scene prompts eng.flow, eng.quality, eng.process (kit) | sonnet | 11 | 1m 39s | 126k | 408fbe8, cherry-picked |
| 2026-12-21 | Deck Task 1: scenes (build + 1 fix round) | sonnet | 11 | 4m 32s | 98k | 077d944, merged |
| 2026-12-21 | Deck Task 1 review + re-review | sonnet | 9 | 34s | 198k | 1 Important (vacuous test), fixed |
| 2026-12-21 | Deck Task 3: motion kit (build + 1 fix round) | sonnet | 18 | 5m 4s | 122k | 8e4fe0d |
| 2026-12-21 | Deck Task 3 review | opus | 6 | 58s | 119k | 1 Important (card-off under reduced motion), 8 minor |
| 2026-12-18 | Render: 12 films (gridplanning flex, redundancy; pm.agile.wip; quality variation, spc, capability; maintenance.condition; spc.tampering; lines buffers, oee_auto, pokayoke, robotbasics) | sonnet | ~60 | ~4 h | n/a | all 24 guards pass, no sentence changed; two nl beats (flex s9, wip s31) re-synthesised once for a 0.42 s comma pause; mp4 not uploaded (R2 by Merijn) |
| 2026-12-21 | Deck Task 2 Ken moods (build + review) | sonnet | 12 | 2m 16s | 194k | 746db48, clean |
| 2026-12-21 | Deck Task 4 home stacks (build + 1 fix round + review + re-review) | sonnet | 52 | 54m | 538k | 07b5285, 1 Important fixed |
| 2026-12-21 | Deck Task 5 lesson trail (build + 2 fix rounds + reviews) | sonnet | 50 | 25m | 580k | a10124b, 2 Important + layout fixed |
| 2026-12-21 | Deck Task 7 answer sheet (build + fix + opus review + re-review) | sonnet/opus | 49 | 17m | 514k | f1b17fa, 2 Critical fixed (NodeList.find, double answer) |
| 2026-12-21 | Deck Task 9 level-up (build + polish + review) | sonnet | 31 | 8m | 406k | 87f2513, clean |
| 2026-12-21 | Deck Task 6 pager (build) + review | opus | 78 | 25m | 374k | 0ad8ac2; 1 Important (pointer capture) in fix |
| 2026-12-21 | Strict fakedom NodeList | sonnet | 14 | 7m 30s | 107k | 29b5967, no src bugs |
| 2026-12-21 | perf.kpis drafts to 21 Dec answers (build + fix) + opus review + re-review | sonnet/opus | 57 | 13m | 640k | 8c11215, 4 Important fixed |
| 2026-12-21 | eng.flow deck readiness (build + fix) + review + re-review | sonnet | 44 | 12m | 500k | 5c2e0a5, read-and-judge rewrite |
| 2026-12-21 | perf id migration design + opus review | opus | 61 | 15m | 404k | 3d66b13; sound with fixes, revising |
| 21 Dec | perf id migration design revision 2 (I1-I7) | opus | 11 | 4.5 min | 259k | aea500c, merged |
| 21 Dec | perf id migration end-to-end review | fable | 34 | 12.4 min | 282k | ready after fixes, I1-I7 |
| 2026-12-21 | eng.mechanics deck readiness (resumed after limit) | sonnet | 5 (resume) | 4.9 min | 154k | done 48a5274, in review |
| 2026-12-21 | Security audit of the live app (read-only) | opus | 28 | 5.2 min | 155k | 11 findings (0 C, 1 H, 3 M, 7 L) |
| 2026-12-21 | Review eng.mechanics readiness | sonnet | - | - | - | FIX: 2 Important, 3 Minor |
| 21 Dec | Flashcard plan revision (owner answers + review fixes) | fable | 36 | 9.7 min | 256k | done, 8 Important + 16 Minor fixed |
| 21 Dec | eng.power re-review 2 | sonnet | 10 | 1 min | 117k | changes needed, 1 Important |
| 21 Dec | Release-0 Task 14 build | sonnet | 22 | 10.7 min | 149k | done, review pending |
| 21 Dec | eng.power fix round 3 | fable | 19 | 6.2 min | 138k | done, re-review pending |
| 21 Dec | Release-0 Task 14 review | sonnet | 13 | 1.2 min | 125k | approved, 3 Minor |
| 21 Dec | eng.power re-review 3 | sonnet | 8 | 1.1 min | 115k | approved, 2 Minor fixed |
| 21 Dec | Flashcards Task 1 build | haiku | 13 | 4.7 min | 105k | done |
| 21 Dec | Flashcards Task 1 review | sonnet | - | - | - | approved, 2 Minor |
| 21 Dec | Flashcards Task 2 build + opus review | sonnet / opus | 7 | 1.7 min | 100k | approved, 2 Minor |
| 21 Dec | Release-0 final review | opus | 53 | 8.2 min | 250k | ready to push, I1 fix wave |
| 21 Dec | Release-0 I1 fix (slotTargets) | sonnet | 6 | 2.7 min | 95k | done |
| 21 Dec | Release-0 smoke regression debug + fix | opus | 19 | 8.3 min | 151k | fixed, pushed |
| 21 Dec | Flashcards Tasks 2-9 builds and reviews | sonnet / opus | - | - | - | all approved, 3 fix rounds |
| 2026-12-21 | Flashcards Task 11 check kinds + fix | sonnet | — | — | 149k (fix round) | complete, review clean |
| 2026-12-21 | Flashcards Task 12 reel flash quiz | sonnet | 28 | 7.5 min | 162k | complete; opus review clean, 5 Minor |
| 2026-12-21 | Review Flashcards Task 12 | opus | 12 | 2.1 min | 137k | approved, 5 Minor |
| 2026-12-21 | Flashcards Task 13 remove sheet/recap/inline | sonnet | 14 | 2.2 min | 124k | built, review pending |
| 2026-12-21 | Review Flashcards Task 13 | opus | — | — | — | approved, 3 Minor |
| 2026-12-21 | Flashcards Task 14 quiet row + header | sonnet | 8 | 1.4 min | 106k | built, review pending |
| 2026-12-21 | Review Flashcards Task 14 | sonnet | 7 | 0.6 min | 107k | approved, 3 Minor |
| 2026-12-21 | Flashcards Task 14 fix round | sonnet | 21 | 2.5 min | 125k | complete |
| 2026-12-21 | Flashcards Task 15 guess + open card | sonnet | 15 | 3 min | 126k | built |
| 2026-12-21 | Review Flashcards Task 15 | sonnet | 9 | 1 min | 120k | changes needed, 1 Important |
| 2026-12-21 | Flashcards Task 15 fix round | sonnet | 3 | 1.1 min | 130k | complete |
| 2026-12-21 | Flashcards Task 16 trail stop | sonnet | 8 | 2.5 min | 112k | built |
| 2026-12-21 | Review Flashcards Task 16 | sonnet | — | — | — | approved, 2 Minor |
| 2026-12-21 | Flashcards Task 17 repeat series | sonnet | — | — | — | built |
| 2026-12-21 | Review Flashcards Task 17 | opus | — | — | — | approved, 6 Minor |
| 2026-12-21 | Flashcards Task 18 end screen | sonnet | — | — | — | built |
| 2026-12-21 | Review Flashcards Task 18 | sonnet | 8 | 1 min | 116k | changes needed, 1 Important |
| 2026-12-21 | Flashcards Task 18 fix round | sonnet | 6 | 1.2 min | 135k | complete |
| 2026-12-21 | Flashcards Task 19 e2e micro | sonnet | — | — | — | built, e2e green |
| 2026-12-21 | Review Flashcards Task 19 | sonnet | 16 | 1.5 min | 141k | approved, 6 Minor |
| 2026-12-21 | Flashcards Task 19 e2e + fix round | sonnet | 52 | 25 min | 225k | complete, e2e micro green |
| 2026-12-21 | Flashcards Task 20 e2e look + screenshots | sonnet | 34 | 26.6 min | 148k | built |
| 2026-12-21 | Review Flashcards Task 20 | sonnet | — | — | — | approved, 5 Minor |
| 2026-12-21 | Flashcards final whole-branch review | opus | 47 | 6.3 min | 232k | ready to ship, 0 C/0 I, 3 Minor |
| 2026-12-21 | Flashcards follow-up T17 M2+M4 | sonnet | 12 | 2 min | 95k | complete; integrator read the 2-line diff |
| 2026-12-21 | Security Task 3 progress migration | sonnet | 4 | 1.4 min | 101k | built |
| 2026-12-21 | Review Security Task 3 | opus | 5 | 2.5 min | 112k | changes needed, 4 Important |
| 2026-12-21 | Security Task 3 fix + opus re-review | sonnet+opus | 8 | 3.4 min | 226k | complete |
| 2026-12-21 | Security Task 4 vendor SDKs | sonnet | 28 | 59 min | 173k | built, concerns |
| 2026-12-21 | Review Security Task 4 | opus | — | — | — | approved, 4 Minor |
| 2026-12-22 | Security Task 5 size limit | sonnet | 19 | 3.6 min | 188k | blocked on limit value |
| 2026-12-22 | Review Security Task 6 | opus | 23 | 2.9 min | 148k | changes needed (1 I) |
| 2026-12-22 | Security Task 6 fix round 1 | sonnet | 3 | 1.5 min | 163k | approved (integrator read) |
| 2026-12-22 | perf.goals level proposal | opus | — | — | — | proposal, 5 decisions for Merijn |
| 2026-12-22 | Security Task 5 set 8 MiB | haiku | 15 | 5.1 min | 101k | done |
| 2026-12-22 | Film inventory | sonnet | 26 | 7.5 min | 204k | 96 films; best eng.joining.weldcell |
| 2026-12-22 | Security Task 7 clean sync input | sonnet | — | — | — | done, concerns |
| 2026-12-22 | Review Security Task 5 | opus | 20 | 3.6 min | 134k | approved, 8 Minor |
| 2026-12-22 | perf.goals G1 draft | sonnet | 28 | 4 min | 208k | 16 micro lessons, 10 new bank items, 11 [check] |
| 2026-12-22 | Review Security Task 7 | opus | 27 | 3.7 min | 158k | changes needed (1 I) |
| 2026-12-22 | Review deck-ready eng.transformers | sonnet | 14 | 1.6 min | 170k | changes needed (2 I) |
| 2026-12-22 | Security Task 8 friend nonce | haiku | — | — | — | done |
| 2026-12-22 | Deck-ready eng.switchgear audit | sonnet | — | — | — | no change needed; 4 length cues |
| 2026-12-22 | Review Security Task 8 | sonnet | — | — | — | approved |
| 2026-12-22 | Security Task 7 fix + opus re-review | sonnet/opus | — | — | — | approved |
| 2026-12-22 | Review perf.goals G1 | opus | 38 | 5.6 min | 206k | changes needed (6 I) |
| 2026-12-22 | perf.goals G1 fix + re-review | sonnet/opus | — | — | — | approved |
| 2026-12-22 | Review Security Task 11 | opus | — | — | — | approved |
| 2026-12-22 | perf.goals G2 draft | sonnet | 27 | 5.7 min | 235k | 16 micro lessons, 10 bank, 13 [check] |
| 2026-12-22 | Review perf.goals G2 | opus | — | — | — | changes needed (3 I) |
| 2026-12-22 | perf.goals G3 OGSM draft | sonnet | 31 | 6.7 min | 238k | 18 micro lessons, 10 bank, 9 [check] |
| 2026-12-22 | films 3D weldcell stills + style | opus | 81 | 23 min | 312k | 3 stills, 3 fixes, style kit; awaiting Merijn |
| 2026-12-22 | eng.lines deck-ready + fix | sonnet | 30 | 21 min | 441k | approved after 1 round |
| 2026-12-22 | perf.goals G3 OGSM review + re-review | opus | 40+ | 8 min | 215k | approved after 1 round |
| 2026-12-22 | perf.goals G4 OKR draft + 2 fix rounds | sonnet | 48 | 10 min | 297k | approved after 2 rounds |
| 2026-12-22 | eng.machining deck-ready + fix | sonnet | 31 | 21 min | 419k | approved after 1 round |
| 2026-12-22 | films 3D weldcell round 2 + renderer | opus | 52 | 17 min | 179k | v2 stills, chunked renderer, poster |
| 2026-12-22 | perf.goals G5 4DX draft + fix + reviews | sonnet/opus | 70 | 20 min | 580k | approved after 1 round |
| 2026-12-22 | eng.moulding deck-ready + minors | sonnet | 28 | 15 min | 222k | approved first round |
| 2026-12-22 | eng.cost deck-ready + fix | sonnet | 29 | 20 min | 215k | approved after 1 round |
| 2026-12-22 | eng.itbasics deck-ready + fix | sonnet | 38 | 22 min | 204k | approved after 1 round |
| 2026-12-22 | eng.joining deck-ready + fix | sonnet | 30 | 26 min | 212k | approved after 1 round |
| 2026-12-22 | eng.gridops deck-ready + fix | sonnet | 23 | 25 min | 170k | approved after 1 round |
| 2026-12-22 | eng.ot deck-ready + fix | sonnet | 29 | 32 min | 208k | approved after 1 round |
| 2026-12-22 | eng.improve deck-ready + fix | sonnet | 35 | 35 min | 199k | approved after 1 round |
| 2026-12-22 | eng.industry40 deck-ready + fix | sonnet | 34 | 26 min | 199k | approved after 1 round |
| 2026-12-22 | eng.cyber deck-ready + fix | sonnet | 41 | 27 min | 194k | approved after 1 round |
| 2026-12-22 | eng.gridplanning deck-ready + 2 fixes | sonnet | 30 | 31 min | 199k | approved after 2 rounds |
| 2026-12-22 | pm.stuck deck-ready + minors | sonnet | 26 | 24 min | 170k | approved |
| 2026-12-22 | pm.scaled deck-ready + fix | sonnet | 26 | 21 min | 190k | approved after 1 round |
| 2026-12-22 | pm.land deck-ready + fix | sonnet | 27 | 37 min | 203k | approved after 1 round |
| 2026-12-22 | pm.lead+outside deck-ready + fix | sonnet | 37 | 50 min | 245k | approved after 1 round |
| 2026-12-22 | pm.negotiate deck-ready + 2 fixes | sonnet | 33 | 47 min | 210k | approved; nl wording finished by integrator |
| 2026-12-22 | eng.gridbasics deck-ready + fix | sonnet | 35 | 57 min | 249k | approved after 1 round |
| 2026-12-22 | pm.intake deck-ready + fix | sonnet | 36 | 29 min | 211k | approved; last wording by integrator |
| 2026-12-22 | pm.close deck-ready + fix | sonnet | 29 | 33 min | 224k | approved after 1 round |
| 2026-12-22 | pm.agile deck-ready + 2 fixes | sonnet | 31 | 61 min | 205k | approved after 2 rounds |
| 2026-12-22 | pm.consult deck-ready + fix | sonnet | 36 | 61 min | 216k | approved after 1 round |
| 2026-12-22 | pm.formats deck-ready + fix | sonnet | 49 | 48 min | 282k | approved; last distractor by integrator |
| 2026-12-22 | pm.analyse deck-ready + fix | sonnet | 28 | 49 min | 242k | approved after 1 round |
| 2026-12-22 | pm.approach deck-ready + 2 fixes | sonnet | 48 | 52 min | 309k | approved after 2 rounds |
| 2026-12-22 | pm.devops deck-ready + fix | sonnet | 33 | 46 min | 246k | approved after 1 round + integrator text |
| 2026-12-22 | pm.itproject deck-ready + fix | sonnet | 37 | 55 min | 243k | approved after 1 round + integrator text |
| 2026-12-22 | keypos rebalance 5 modules | sonnet | 17 | 7 min | 145k | approved, 1 item reverted |
| 2026-12-22 | pm.measure deck-ready + fix | sonnet | 39 | 48 min | 251k | approved after 1 round + integrator text |
| 2026-12-22 | pm.portfolio deck-ready + fix | sonnet | 34 | 23 min | 252k | approved after 1 round |
| 2026-12-22 | pm.plan deck-ready + self-fix + fix | sonnet | 69 | 59 min | 250k | approved after 1 round |
| 2026-12-22 | pm.run deck-ready + fix | sonnet | 32 | 23 min | 250k | approved after 1 round + integrator text |
| 2026-12-22 | Review of the smoke test rewrite (parallel workers, updated steps) | opus | 20 | 2 min | 184k | sent back once: a marker that could miss its fix, a stderr false alarm, 3 lost checks; all fixed by the integrator |
| 2026-12-22 | bank pass 1 (8 items) + fix | sonnet | 33 | 11 min | 246k | approved after 1 round |
| 2026-12-22 | proposal perf.data | opus | 52 | 4 min | 263k | done, review pending |
| 2026-12-22 | proposal perf.variation | opus | 61 | 5 min | 268k | done, review pending |
| 2026-12-22 | bank pass 2 eng (10 typed, 18 moved) | sonnet | 30 | 10 min | 222k | built, review pending |
| 2026-12-22 | proposal perf.dashboards | opus | 77 | 6 min | 310k | done, changes needed |
| 2026-12-22 | bank pass 2 pm (15 typed) | sonnet | 42 | 13 min | 276k | built, count incomplete, review pending |
| 2026-12-22 | joint review of 3 perf proposals | opus | 44 | 5 min | 320k | 13 important findings |
| 2026-12-22 | review bank pass 2 eng | sonnet | n/a | n/a | n/a | 4 important findings (usage lost in restart) |
| 2026-12-22 | review bank pass 2 pm | sonnet | n/a | n/a | n/a | 10 important findings (usage lost in restart) |
| 2026-12-22 | security T9 CSP | sonnet | n/a | n/a | n/a | done with concerns, review pending |
| 2026-12-22 | security T10 Supabase client | sonnet | n/a | n/a | n/a | done with concerns, review pending |
| 2026-12-22 | review security T9 | opus | 17 | 3 min | 174k | approved, 1 condition for Push C |
| 2026-12-22 | review security T10 | opus | 26 | 5 min | 193k | changes requested: stale push after offline |
| 2026-12-22 | review bank pass 2b (41 items) | sonnet | 31 | 5 min | 294k | 12 important findings |
| 2026-12-22 | revision of 3 perf proposals | opus | 51 | 8 min | 275k | 6 findings left after re-review |
| 2026-12-22 | re-review of 3 perf proposals | opus | n/a | n/a | n/a | exact replacement text given |
| 2026-12-22 | re-review of 3 perf proposals (usage) | opus | 37 | 4 min | 220k | see line above |
| 2026-12-22 | proposals rhythm, behaviour, conversation | opus | 95 | 9 min | 212k | done, review pending |
| 2026-12-22 | fix security T10 round 1 | sonnet | 10 | 8 min | 146k | fixed, re-review pending |
| 2026-12-22 | fix rounds bank eng (2 commits) | sonnet | 20 | 15 min | 181k | re-review pending |
| 2026-12-22 | fix rounds bank pm (2 commits) | sonnet | 25 | 13 min | 223k | re-review pending |
| 2026-12-22 | review rhythm, behaviour, conversation | opus | 44 | 5 min | 309k | 12 important findings, exact text |
| 2026-12-22 | re-review security T10 | opus | 4 | 1 min | 214k | approved |
| 2026-12-22 | re-review bank eng | sonnet | 10 | 1 min | 139k | 4 wording points |
| 2026-12-22 | review lesson end extras (figure, said line) | opus | 6 | 1 min | 115k | approved, 1 nit taken |
| 2026-12-22 | re-review bank pm | sonnet | 25 | 7 min | 199k | 4 important, 1 minor, exact text |
| 2026-12-22 | proposals rhythm, behaviour, conversation: review fixes | opus | 6 | 2 min | 244k | all applied |
| 2026-12-22 | draft perf.data source | sonnet | 23 | 8 min | 278k | sent back once |
| 2026-12-22 | draft perf.data collect | sonnet | 22 | 9 min | 286k | sent back once |
| 2026-12-22 | design + plan chart component | opus | 76 | 29 min | 322k | in build |
| 2026-12-22 | security combined check + Task 12 | opus | 24 | 20 min | 177k | approved |
| 2026-12-22 | review Task 12 | opus | 12 | 2 min | 139k | approved, 1 follow-up task |
| 2026-12-22 | review draft collect | sonnet | 19 | 3 min | 205k | 9 important |
| 2026-12-22 | review draft source | sonnet | 18 | 3 min | 231k | 12 important |
| 2026-12-22 | build chart component tasks 1-3 | sonnet | 30 | 17 min | 192k | in review |
| 2026-12-22 | collect fixes | sonnet | 3 | 1 min | 304k | approved, 2 minors by integrator |
| 2026-12-22 | re-review collect | sonnet | 19 | 1 min | 160k | approved |
| 2026-12-22 | source fixes | sonnet | 6 | 2 min | 310k | sent back, exact text |
| 2026-12-22 | re-review source | sonnet | 17 | 2 min | 194k | 1 important, 10 small |
| 2026-12-22 | source fixes round 2 | sonnet | 3 | 1 min | 317k | accepted, lint 0 |
| 2026-12-22 | review chart component tasks 1-3 | opus | 33 | 5 min | 241k | 9 important, 8 minor, exact diff |
| 2026-12-22 | final review security branch | opus | 29 | 10 min | 226k | ship with conditions, 3 important |
| 2026-12-22 | draft perf.rhythm daystart | sonnet | 31 | 11 min | 322k | in review |
| 2026-12-22 | review draft daystart | sonnet | 22 | 3 min | 210k | 8 important |
| 2026-12-22 | draft perf.behaviour target | sonnet | 43 | 14 min | 169k | in review |
| 2026-12-22 | daystart fixes, 2 rounds | sonnet | 10 | 3 min | 348k | accepted |
| 2026-12-22 | re-review daystart | sonnet | 8 | 1 min | 248k | 1 important, 3 minor |
| 2026-12-22 | draft perf.conversation talk | sonnet | 37 | 12 min | 326k | in review |
| 2026-12-22 | review draft target | sonnet | 44 | 5 min | 252k | 7 important, facts checked |
| 2026-12-22 | target fixes | sonnet | 4 | 2 min | 195k | in re-review |
| 2026-12-22 | re-review target | sonnet | 7 | 1 min | 297k | 1 important, 4 minor |
| 2026-12-22 | review draft talk | opus | 30 | 6 min | 280k | 15 important, rules for later topics |
| 2026-12-22 | talk fixes | sonnet | 9 | 2 min | 134k | in re-review |
| 2026-12-22 | v767 review: back to the guess, look-back button, singular level | sonnet | 9 | 39 s | 126k | accepted (approved, no findings to fix) |
| 2026-12-22 | re-review talk | opus | 5 | 1 min | 299k | 1 important, 1 minor |
| 2026-12-22 | draft perf.rhythm cadence | sonnet | - | - | - | in review |
| 2026-12-22 | chart stage 1, fix round 1 | sonnet | 53 | 31 min | 354k | in re-review |
| 2026-12-22 | assemble Push C + offline fix | sonnet | 30 | 21 min | 176k | short opus look running |
| 2026-12-22 | target final texts + draft red | sonnet | 27 | 8 min | 319k | target accepted, red in review |
| 2026-12-22 | draft perf.rhythm cadence + fixes | sonnet | 27 | 13 min | 259k | in re-review |
| 2026-12-22 | review draft cadence | sonnet | 28 | 4 min | 359k | 5 important |
| 2026-12-22 | re-review cadence | sonnet | 10 | 3 min | 149k | 1 important, 3 minor, contradiction with a live lesson solved |
| 2026-12-22 | re-review chart stage 1 | opus | 12 | 1 min | 305k | approved, 2 minor |
| 2026-12-22 | talk final texts + draft feedback | sonnet | 40 | 9 min | 315k | talk accepted, feedback in review |
| 2026-12-22 | look at Push C (I1 fix) | opus | 6 | 2 min | 256k | approved after one test line |
| 2026-12-22 | review draft red | opus | - | - | - | 13 important of 28 |
| 2026-12-22 | review draft feedback | sonnet | - | - | - | 12 important |
| 2026-12-22 | red fixes | sonnet | 10 | 4 min | 155k | in re-review |
| 2026-12-22 | feedback fixes | sonnet | 4 | 2 min | 343k | in re-review |
| 2026-12-22 | chart tasks 4 and 5 | sonnet | - | - | - | whole-stage look running |
| 2026-12-22 | cadence final texts + draft reward | sonnet | - | - | - | cadence accepted, reward in review |
| 2026-12-22 | re-review feedback | sonnet | 7 | 1 min | 335k | approved, 7 minor |
| 2026-12-22 | re-review red | opus | 5 | 1 min | 263k | 1 important, 3 minor |
| 2026-12-22 | review draft reward | sonnet | 62 | 8 min | 318k | 14 important, sources opened |
| 2026-12-22 | feedback final texts + draft hold | sonnet | 33 | 9 min | 228k | feedback accepted, hold in review |
| 2026-12-22 | red final texts + draft trust | sonnet | 38 | 9 min | 324k | red accepted, trust in review |
| 2026-12-22 | draft perf.data shape | sonnet | 28 | 6 min | 289k | in review, first topic with charts |
| 2026-12-22 | reward fixes | sonnet | - | - | - | re-review queued |
| 2026-12-22 | review draft hold | sonnet | - | - | - | 7 important |
| 2026-12-22 | design smarter app update | fable | - | - | - | 19 rulings, measured, in review |
| 2026-12-22 | review design shared device | opus | - | - | - | approved with 4 important, one extra task |
| 2026-12-22 | hold fixes | sonnet | - | - | - | in re-review |
| 2026-12-22 | re-review hold | sonnet | 4 | 1 min | 210k | 3 minor |
| 2026-12-22 | review draft shape (first charts) | opus | - | - | - | 13 important of 26, 12 rules for chart lessons |
| 2026-12-22 | review draft trust | sonnet | - | - | - | 11 important, charts rendered |
| 2026-12-22 | shape fixes | sonnet | - | - | - | in re-review |
| 2026-12-22 | re-review reward | sonnet | - | - | - | 2 important, 5 minor |
| 2026-12-22 | trust fixes | sonnet | - | - | - | in re-review |
| 2026-12-22 | re-review shape | opus | 7 | 1 min | 274k | approved, 4 minor |
| 2026-12-22 | re-review trust | sonnet | 14 | 1.5 min | 252k | 2 texts, applied |
| 2026-12-22 | draft perf.variation compare (7 charts) | sonnet | - | - | - | in review |
| 2026-12-22 | reward last texts + draft perf.variation signal (charts) | sonnet | - | - | - | reward done, signal in review |
| 2026-12-22 | recovery of the evening's work from the event log | main + haiku harvesters | - | about 2 h | - | nearly all commits proven identical by hash; film frames lost |
| 2026-12-23 | review perf.conversation practice test | sonnet | 20 | 4.6 min | 250k | changes needed, exact texts |
| 2026-12-23 | review security Task 13 | opus | 22 | 5.3 min | 160k | approved with a release condition (trigger check) |
| 2026-12-23 | review signal, compare, chart stage 2 | opus | - | - | - | changes needed on all three |
| 2026-12-23 | fix perf.conversation practice test | sonnet | 16 | 1.8 min | 197k | merged |
| 2026-12-23 | fix perf.variation signal | sonnet | 27 | 2.2 min | 199k | merged, in re-review |
| 2026-12-23 | fix perf.variation compare | sonnet | 28 | 2.2 min | 201k | merged, in re-review |
| 2026-12-23 | re-review perf.variation signal + compare | opus | 37 | 3.5 min | 288k | approved after 13 small texts |
| 2026-12-23 | last texts perf.variation | sonnet | 19 | 1 min | 130k | merged |
| 2026-12-23 | fix chart stage 2 | sonnet | 27 | 9.3 min | 168k | in re-review |
| 2026-12-23 | fix security Task 13 | sonnet | 19 | 3.1 min | 145k | approved |
| 2026-12-23 | re-review security Task 13 | opus | 17 | 4.9 min | 150k | approved; database check sharpened |
| 2026-12-23 | last points security Task 13 | sonnet | 7 | 2.4 min | 112k | on claude/security-hold |
| 2026-12-23 | re-review chart stage 2 | opus | 18 | 5.9 min | 182k | ready to merge; writing rules 18 and 19 |
| 2026-12-23 | draft perf.variation decide | sonnet | 37 | 7.4 min | 344k | in review |
| 2026-12-23 | review perf.variation decide | opus | 32 | 6.2 min | 280k | 18 Important, exact texts |
| 2026-12-23 | fix perf.variation decide | sonnet | - | - | - | merged, in re-review |
| 2026-12-23 | re-review perf.variation decide | sonnet | 23 | 2 min | 180k | approved after 2 small texts |
| 2026-12-23 | draft perf.rhythm review | sonnet | 37 | 9.8 min | 309k | reviewed |
| 2026-12-23 | review perf.rhythm review | opus | 31 | 6.6 min | 310k | 11 Important, exact texts |
| 2026-12-23 | draft perf.dashboards decisions | sonnet | 39 | 7.3 min | 277k | reviewed |
| 2026-12-23 | review perf.dashboards decisions | opus | 35 | 6.5 min | 242k | 20 Important, exact texts |
| 2026-12-23 | re-review shared-device design | opus | 20 | 25 min | 218k | ready to build after 5 points |
| 2026-12-23 | fix perf.rhythm review | sonnet | 23 | 1.8 min | 208k | merged |
| 2026-12-23 | re-review perf.rhythm review | sonnet | 26 | 1.8 min | 197k | approved after 4 small texts |
| 2026-12-23 | fix perf.dashboards decisions | sonnet | 21 | 1.6 min | 217k | merged |
| 2026-12-23 | re-review perf.dashboards decisions | sonnet | 20 | 2 min | 175k | approved after 4 small texts |
| 2026-12-23 | practice test perf.variation (13 charts) | sonnet | 46 | 10.4 min | 140k | in review |
| 2026-12-23 | review app-update design | fable | 41 | 34 min | 266k | 8 Important, no redesign |
| 2026-12-23 | review practice test perf.variation | opus | 29 | 5.1 min | 239k | 9 Important, exact texts |
| 2026-12-23 | fix practice test perf.variation | sonnet | 24 | 1.9 min | 177k | merged |
| 2026-12-23 | draft perf.dashboards charts | sonnet | 37 | 8.7 min | 293k | in review |
| 2026-12-23 | apply app-update design review | sonnet | 26 | 13.9 min | 232k | 39 worker tests pass in a scratch build |
| 2026-12-23 | draft perf.dashboards notation | sonnet | 45 | 8 min | 297k | in review |
| 2026-12-23 | review perf.dashboards charts | opus | 45 | 7.9 min | 316k | 19 Important, exact texts |
| 2026-12-23 | fix perf.dashboards charts | sonnet | 26 | 1.7 min | 229k | in re-review |
| 2026-12-23 | review perf.dashboards notation | opus | 45 | 7.9 min | 329k | 20 Important, exact texts |
| 2026-12-23 | draft perf.dashboards board | sonnet | 40 | 8.8 min | 331k | in review |
| 2026-12-23 | fix perf.dashboards notation | sonnet | 21 | 1.2 min | 191k | in re-review |
| 2026-12-23 | re-review perf.dashboards charts | sonnet | 40 | 2.7 min | 206k | approved after 10 small texts |
| 2026-12-23 | re-review perf.dashboards notation | sonnet | 29 | 2.7 min | 213k | approved after 8 small texts |
| 2026-12-23 | draft practice test perf.data (9 charts) | sonnet | 46 | 8.3 min | 333k | in review |
| 2026-12-23 | build shared phone (Task 15) | sonnet | 53 | 30 min | 225k | in security review |
| 2026-12-23 | review perf.dashboards board | opus | 37 | 7.5 min | 301k | 22 Important, old slots hold |
| 2026-12-23 | draft practice test perf.behaviour (3 charts) | sonnet | 31 | 7.9 min | 331k | in review |
| 2026-12-23 | fix perf.dashboards board | sonnet | 27 | 2.1 min | 257k | in re-review |
| 2026-12-23 | draft practice test perf.rhythm (4 charts) | sonnet | 34 | 7.4 min | 323k | in review |
| 2026-12-23 | re-review perf.dashboards board | sonnet | 20 | 1.8 min | 205k | approved after 5 small texts |
| 2026-12-23 | review practice test perf.data | opus | 38 | 8.2 min | 357k | 15 Important, exact texts |
| 2026-12-23 | review practice test perf.behaviour | sonnet | 39 | 7.1 min | 306k | 12 Important, exact texts |
| 2026-12-23 | fix practice test perf.data | sonnet | 28 | 2 min | 194k | in re-review |
| 2026-12-23 | review practice test perf.rhythm | sonnet | 50 | 7.7 min | 318k | 7 Important, not blind |
| 2026-12-23 | fix practice test perf.behaviour | sonnet | 19 | 2.6 min | 171k | in re-review |
| 2026-12-23 | re-review practice test perf.data | sonnet | 35 | 3.9 min | 236k | approved after 4 small texts |
| 2026-12-23 | fix practice test perf.rhythm | sonnet | 21 | 2.1 min | 207k | in re-review |
| 2026-12-23 | re-review practice test perf.behaviour | sonnet | 28 | 2.8 min | 201k | approved after 7 small texts; not blind |
| 2026-12-23 | security review shared phone build | opus | 38 | 14.8 min | 257k | 2 Important (two tabs), tested diff |
| 2026-12-23 | blind answers, behaviour and data tests | sonnet | 2 | 0.4 min | 96k | 58 of 59 right, 1 item changed |
| 2026-12-23 | draft practice test perf.dashboards (16 charts) | sonnet | 47 | 10.6 min | 128k | in review |
| 2026-12-23 | re-review practice test perf.rhythm, blind | sonnet | 26 | 2.6 min | 212k | 33 of 34 right, 5 small texts, approved |
| 2026-12-23 | blind answers, dashboards test | sonnet | 17 | 0.5 min | 93k | 38 of 38 right; 11 chart items did not need the chart |
| 2026-12-23 | review practice test perf.dashboards | opus | 37 | 6.9 min | 309k | 11 Important, 9 Minor, exact texts tried on a copy |
| 2026-12-23 | draft practice test perf.goals (48 items) | sonnet | 37 | 9 min | 354k | in review |
| 2026-12-23 | blind answers, goals test | sonnet | 1 | 0.2 min | 88k | see review |
| 2026-12-23 | rework four old lessons perf.kpis | sonnet | 46 | 9.1 min | 145k | in review |
| 2026-12-23 | fixes practice test perf.dashboards | sonnet | 35 | 3.3 min | 217k | 20 points plus blind notes, in re-review |
| 2026-12-23 | second blind round, dashboards test | sonnet | 18 | 0.5 min | 93k | 37 of 38 right; 1 option changed |
| 2026-12-23 | re-review practice test perf.dashboards | sonnet | 26 | 1.8 min | 203k | approved after 2 small texts |
| 2026-12-23 | fixes shared phone (I1, I2, M1-M9) | sonnet | 41 | 16.3 min | 214k | 13 commits, 2587 tests, in re-review |
| 2026-12-23 | review practice test perf.goals | sonnet | 34 | 7.6 min | 333k | 18 Important, 18 Minor, exact texts tried on a copy |
| 2026-12-23 | review reworked old lessons perf.kpis | opus | 51 | 6.8 min | 319k | 11 Important, 8 Minor, all text, applied by script |
| 2026-12-23 | fixes practice test perf.goals | sonnet | 28 | 3.2 min | 203k | 36 points plus blind notes, in re-review |
| 2026-12-23 | re-review reworked old lessons perf.kpis | sonnet | 26 | 4.2 min | 207k | approved after 5 small texts |
| 2026-12-23 | second blind round, goals test | sonnet | 1 | 0.3 min | 89k | 41 of 42 right |
| 2026-12-23 | re-review practice test perf.goals | sonnet | 30 | 2.7 min | 239k | approved after 3 small texts |
| 2026-12-23 | draft practice test perf.kpis (42 items, 2 charts) | sonnet | 46 | 9.1 min | 186k | in review |
| 2026-12-23 | blind answers, KPI test | sonnet | 3 | 0.3 min | 88k | 37 of 38 right |
| 2026-12-23 | review practice test perf.kpis | sonnet | 34 | 6.4 min | 288k | 20 Important, 13 Minor, exact texts tried on a copy |
| 2026-12-23 | re-review shared phone fixes | opus | 33 | 19.6 min | 215k | 1 Critical (tap through the new strip), 2 Important, tested diff |
| 2026-12-23 | fixes practice test perf.kpis, 3 new items | sonnet | 41 | 5.6 min | 273k | 33 points plus blind notes, in re-review |
| 2026-12-23 | second blind round, KPI test | sonnet | 4 | 0.3 min | 90k | 41 of 41 right |
| 2026-12-23 | re-review practice test perf.kpis | sonnet | 31 | 2.9 min | 224k | approved after 5 small texts |
| 2026-12-23 | shared phone: fixes from re-review 1 | sonnet | 45 | 29.5 min | 198k | all fixed, 960 taps on the strip choose nothing, in re-review |
| 2026-12-23 | vary option order of select-all items in practice tests | sonnet | 37 | 64 min | 229k | right options evenly spread; opus review: merge, 2 test gaps closed |
| 2026-12-23 | plan for wiring the eight perf modules | fable | 88 | 21.9 min | 180k | 18 tasks plus a recipe per wave, in review |
| 2026-12-23 | second re-review shared phone | opus | 27 | 33.6 min | 227k | ready for the phone check; older live fault confirmed (restore overwrites the cloud) |
| 2026-12-23 | review of the perf wiring plan | fable | 105 | 22.5 min | 230k | build after fixes: 11 Important, 8 Minor, tried with the real old client |
| 2026-12-23 | app update, tasks 1 to 3 (list, test server, worker) | sonnet | 17 | 9.6 min | 153k | 2629 pass, no deviations, in review |
| 2026-12-23 | wiring plan corrected after its review | sonnet | 20 | 3.4 min | 206k | all 19 points in, 18 tasks |
| 2026-12-23 | perf.kpis drafts pass the app validator (33 to 0) | sonnet | 41 | 9.9 min | 296k | approved after 9 small texts |
| 2026-12-23 | review of the perf.kpis repairs | sonnet | 27 | 5.7 min | 201k | 3 Important, 6 Minor, all applied |
| 2026-12-23 | restore with sync on merges first (live data-loss fault) | sonnet | 30 | 31 min | 209k | 6 cases failed before, pass now; in review |
| 2026-12-23 | review 3R of the new worker | opus | 22 | 18.6 min | 211k | go on; 1 Important (dead version not healed by reload), 3 Minor, tested diffs |
| 2026-12-23 | perf.data drafts pass the app validator (task D1) | sonnet | 38 | 5.9 min | 206k | approved after 6 small texts |
| 2026-12-23 | review of the perf.data repairs | sonnet | 32 | 3.5 min | 239k | 2 Important, 4 Minor, all applied |
| 2026-12-23 | review of the restore fix | opus | 34 | 18.2 min | 228k | 4 findings (3 older and live), tested diff; security branch needs its own port |
| 2026-12-23 | perf.goals drafts pass the app validator and lint | sonnet | 40 | 15.9 min | 311k | 185 lint findings to 0; approved after 18 small texts |
| 2026-12-23 | review of the perf.goals repairs | sonnet | 28 | 7.7 min | 236k | 1 Important, 17 Minor, all applied |
| 2026-12-23 | sync findings F1 to F4 fixed | sonnet | 31 | 18.1 min | 199k | 2484 tests pass; approved after diff C |
| 2026-12-23 | perf.variation drafts pass the app validator and lint | sonnet | 28 | 7.3 min | 216k | 34 texts; approved after 2 small texts |
| 2026-12-23 | review of the perf.variation repairs | sonnet | 30 | 3.4 min | 229k | 2 Minor, applied |
| 2026-12-23 | perf.dashboards drafts pass the app validator and lint | sonnet | 29 | 7.2 min | 197k | 38 texts; approved after 5 small texts |
| 2026-12-23 | re-review of the sync fixes | opus | 35 | 17.2 min | 269k | 1 Medium, 4 Low, tested diff C applied; release v777 |
| 2026-12-23 | review of the perf.dashboards repairs | sonnet | 22 | 6.3 min | 245k | 5 Minor, applied |
| 2026-12-23 | perf foundation F1 to F3 | sonnet | 54 | 90 min | 249k | approved after 5 fixes |
| 2026-12-23 | perf.rhythm drafts pass the app validator and lint | sonnet | 27 | 6 min | 200k | 19 texts; approved after 8 replacements |
| 2026-12-23 | review of the perf.rhythm repairs | sonnet | 29 | 4.5 min | 208k | 4 small findings, applied |
| 2026-12-23 | review of perf foundation F1 to F3 | opus | 48 | 8.7 min | 316k | 4 Important, 1 small, tested diff applied |
| 2026-12-23 | version line visible, from the code, with the offline state | sonnet | 22 | 18.4 min | 145k | found that the bottom bar covered the old line; approved after 3 fixes |
| 2026-12-23 | perf.behaviour drafts pass the app validator and lint | sonnet | 32 | 7.1 min | 253k | 34 texts; approved after 13 replacements |
| 2026-12-23 | review of the perf.behaviour repairs | sonnet | 24 | 3.6 min | 214k | 2 Major (terms that open the wrong meaning), 3 Minor, applied |
| 2026-12-23 | restore and sync fixes ported to the security branch | sonnet | 38 | 24.7 min | 288k | 2628 tests pass; in review (opus) |
| 2026-12-23 | review of the version line | sonnet | - | - | - | 1 Important, 2 Minor, tested diff applied |
| 2026-12-23 | perf.conversation drafts pass the app validator and lint | sonnet | 30 | 7.2 min | 243k | 34 texts; approved after 8 replacements |
| 2026-12-23 | review of the perf.conversation repairs | sonnet | 20 | 2.9 min | 212k | 5 Minor, applied |
| 2026-12-23 | perf foundation F4, F11, F5 | sonnet | 49 | 21.7 min | 276k | approved after 4 fixes |
| 2026-12-23 | perf foundation F6 to F10 | sonnet | 51 | 17.4 min | 303k | approved after 2 fixes |
| 2026-12-23 | app update: rescue, wiring, browser test, deploy step | sonnet | - | - | - | 2652 tests pass; final review after the merge with the restore port |
| 2026-12-23 | terms that open the wrong meaning, six perf modules | sonnet | 50 | 17.5 min | 143k | 111 replacements, applied after review |
| 2026-12-23 | review of the term repairs | sonnet | 36 | 9.7 min | 279k | 15 changed, 4 dropped, 4 added; bank checks 0 errors |
| 2026-12-23 | review of the restore port | opus | 30 | 36.7 min | 233k | 2 medium (two open tabs), 2 low; tested diff applied |
| 2026-12-23 | review of perf foundation F6 to F10 | opus | 38 | 20 min | 263k | 2 medium, 3 low; tested diff applied |
| 2026-12-23 | review of perf foundation F4, F5, F11 | opus | - | - | - | 1 Important, 1 Medium, 2 small; tested diff applied |
| 2026-12-23 | intros and openers for seven perf modules | sonnet | 22 | 2.9 min | 223k | 178 texts; approved after 118 replacements |
| 2026-12-23 | review of the intros and openers | sonnet | 24 | 5.3 min | 284k | 9 truth or safety findings; many openers gave an answer away; applied |
| 2026-12-23 | assembler script; perf.data wired with intro, openers and content tests | sonnet | 76 | 30.5 min | 329k | 2560 tests pass; two repairs, then final review |
| 2026-12-23 | review and takeover of PR 3, smoke test | sonnet | - | - | - | 165 of 165 steps pass; one step repaired |
| 2026-12-23 | review of the perf.data intro and openers | sonnet | 22 | 4.5 min | 218k | 28 texts rewritten |
| 2026-12-23 | lists in lesson text, drift test, bank header, null after a term | sonnet | 42 | 14 min | 253k | 2576 tests pass; in the R1 final review |
| 2026-12-23 | final review of the security release and the app update | opus | 45 | 41.5 min | 320k | ready after two small fixes, both applied |
| 2026-12-23 | term meanings in 19 live Projects modules | sonnet | - | - | - | about 8,800 places read; 170 hints, 50 sentences, 20 definitions; in review |
| 2026-12-23 | final review of release R1 (perf.data) | opus | 95 | 22.7 min | 295k | release after small fixes, applied; rollback tried |
| 2026-12-23 | review of the term repairs in Projects | sonnet | - | - | - | 36 hints still gave the answer; about 50 replacements applied |
| 2026-12-23 | funnel plot in the chart code | sonnet | 33 | 8.3 min | 202k | 123 charts unchanged |
| 2026-12-23 | review of the funnel plot | opus | - | - | - | five code fixes, two text fixes, applied |
| 2026-12-23 | wire perf.kpis, wave 1 with moved lessons | sonnet | - | - | - | 2592 tests pass; in opus review |
| 2026-12-23 | review of wave 1 (perf.kpis, moved lessons) | opus | 55 | 18 min | 118k | 2000 simulated sync histories, no loss; text fixes applied |
| 2026-12-23 | wire perf.goals, wave 2 | sonnet | - | - | - | 2597 tests pass; in opus review |
| 2026-12-23 | review of wave 2 (perf.goals) | opus | 69 | 20.6 min | 147k | 2100 simulated histories, no loss; low findings applied |
| 2026-12-23 | two Dutch legal points (bill 35.592, AP on illness) | haiku | 14 | 1.0 min | 101k | bill last seen pending; AP site closed to fetching |
| 2026-12-23 | English read of perf.data, kpis, goals | sonnet | 36 | 14.4 min | 136k | no truth errors; 84 replacements applied |
| 2026-12-23 | prepare drafts of waves 4 to 7 | sonnet | 52 | 25.1 min | 255k | 5 commits; in review |
| 2026-12-23 | term check Engineering group 1 (7 modules) | sonnet | 65 | 27.6 min | 114k | 120 hints, 12 definitions, 17 sentences; in review |
| 2026-12-23 | term check Engineering group 4 (7 modules) | sonnet | - | - | - | 98 hints, 7 definitions, about 12 sentences; in review |
| 2026-12-23 | bullet graph and second axis | sonnet | 31 | 29.8 min | 202k | 125 existing charts unchanged; in opus review |
| 2026-12-23 | term check Engineering group 3 (7 modules) | sonnet | 49 | 32.6 min | 362k | about 113 hints, 15 terms; in review |
| 2026-12-23 | term check Engineering group 2 (6 modules) | sonnet | - | - | - | 99 hints, about 15 terms; in review |
| 2026-12-23 | review of term group 1 | sonnet | 32 | 10.1 min | 229k | 39 of 120 hints still gave the answer; 86 replacements |
| 2026-12-23 | review of bullet graph and second axis | opus | 30 | 10.3 min | 207k | 2 medium, 5 low; diff applied |
| 2026-12-23 | queue of small app faults | sonnet | 72 | 40.0 min | 288k | 5 of 6 repaired, 1 not reproduced; in opus review |
| 2026-12-23 | review of term group 4 | sonnet | - | - | - | 49 of 98 hints gave the answer; 102 replacements |
| 2026-12-23 | review of term group 2 | sonnet | 28 | 8.1 min | 221k | 56 of 99 hints replaced |
| 2026-12-23 | review of term group 3 | sonnet | - | - | - | 63 of 114 hinted questions replaced |
| 2026-12-23 | 96 painting requests (4 perf modules, maintenance, safety) | sonnet | 9 | 2.6 min | 137k | two rewritten by the integrator |
| 2026-12-23 | review of the drafts of waves 4 to 7 | sonnet | 52 | 31.4 min | 284k | 16 pairs applied: chairing, action line, one list |
| 2026-12-23 | wire wave 3, perf.variation | sonnet | 114 | 70.3 min | 366k | approved after one sentence and 5 pairs |
| 2026-12-23 | review of wave 3 | opus | 73 | 25.1 min | 152k | approve; 1400 simulated histories, no loss |
| 2026-12-23 | review of the app faults (ui-queue) | opus | - | - | - | merge with repair; lesson end opened scrolled down |
| 2026-12-23 | hints and "steer on" in Projects | sonnet | 28 | 11.1 min | 256k | 164 of 345 hints replaced, in review |
| 2026-12-23 | review of the hints in Projects | sonnet | 19 | 4.5 min | 208k | 26 of 164 replaced again, 8 sentences; with the hint rules in the brief 16 percent failed, before that about half |
| 2026-12-23 | wire wave 4, perf.dashboards | sonnet | 89 | 50.7 min | 155k | 2717 pass, smoke 112 of 112; in review |
| 2026-12-23 | "this lesson has grown" line | sonnet | - | - | - | 2627 pass; in opus review |
| 2026-12-23 | review of wave 4 | opus | - | - | - | approve; three low findings, 1400 histories, no loss |
| 2026-12-23 | wire wave 5, perf.rhythm | sonnet | 90 | 22.3 min | 352k | 2724 pass, smoke 112, rollback dry run green; in review |
| 2026-12-23 | review of the grown-lesson line | opus | - | - | - | approve with one line per topic; 24,810 readings, no false alarm |
| 2026-12-23 | review of wave 5 | opus | - | - | - | approve; five low findings, 1400 histories, no loss; land as a merge commit |
| 2026-12-23 | wire wave 6, perf.behaviour | sonnet | 82 | 31.3 min | 335k | 2729 pass, smoke 112, rollback dry run green; in review |
| 2026-12-23 | review of wave 6 | opus | 63 | 11.9 min | 188k | approve; six low findings, 1600 histories, no loss |
| 2026-12-23 | wire wave 7, perf.conversation; pm.perform out of the app | sonnet | 131 | 36.1 min | 315k | 2736 pass, smoke 112, rollback dry run green; in review |
| 2026-12-23 | review of wave 7, end of pm.perform | opus | 85 | 14.6 min | 295k | approve; four low findings, 1600 histories, no loss; Q3 (field films) to ask before wave 7 |
| 2026-12-23 | queued browser checks, sweeps filter | sonnet | 47 | 29.1 min | 287k | checks good, one fault found (coach model cut at 150% text); the patch still held a line that skipped every older check, caught by the integrator |
| 2026-12-23 | roadmap proposal | fable | 32 | 5.9 min | 185k | nine ranked proposals, work list, six questions for Merijn; task 4 of the list was already done |
| 2026-12-23 | level proposals for four Speaking modules | opus | - | - | - | 64 lessons proposed, 5 questions for Merijn; one live claim in pm.lead.self to correct |
| 2026-12-23 | 3D film 2, eng.lines.robotbasics: scene and stills | sonnet | 51 | 19.3 min | 337k | scene for the whole film, five stills; opus review running; stills with Merijn |
| 2026-12-23 | bank lint and the claim in pm.lead.self | sonnet | - | - | - | 1 item rewritten, 29 kept with a reason; claim corrected from the 2025 replication; checker counts right answers of "all" items as wrong options |
| 2026-12-23 | speak.words short, four lessons nl and en | sonnet | - | - | - | drafts on sw-short; opus review running |
| 2026-12-23 | speak.words hedges, four lessons nl and en | sonnet | 40 | 8.0 min | 275k | drafts on sw-hedges; opus review running |
| 2026-12-23 | speak.words assert, four lessons nl and en | opus | 59 | 11.9 min | 336k | drafts on sw-assert; review next |
| 2026-12-23 | review speak.words short | opus | 35 | 8.0 min | 267k | 0 critical, 21 important, 13 minor; fixes applied on sw-short |
| 2026-12-23 | review speak.words hedges | opus | - | - | - | 0 critical, 22 important, 8 minor; fixes applied on sw-hedges |
| 2026-12-23 | speak.voice: ten typed questions to taps, and the review | sonnet, sonnet | 21 | 16.8 min | 215k | review replaced one and repaired seven (one factual error: t and k) |
| 2026-12-23 | speak.words disagree, four lessons nl and en | sonnet | 43 | 11.2 min | 360k | drafts on sw-disagree; opus review running |
| 2026-12-23 | review speak.words assert | opus | - | - | - | 0 critical, 23 important, 12 minor; fixes applied |
| 2026-12-23 | speak.words bank, 40 items nl and en | sonnet | - | - | - | draft on sw-words, 0 errors, 0 lint; review follows |
| 2026-12-23 | review speak.words disagree | opus | 46 | 9.1 min | 333k | 0 critical, 19 important, 16 minor; fixes applied on sw-words |
| 2026-12-23 | review speak.words bank | sonnet | 29 | 6.2 min | 267k | 3 items replaced, 1 key swapped, tells removed; fixes applied; b25 rewritten by the integrator |
| 2026-12-23 | review 3D film robotbasics | opus | 62 | 50 min | 324k | 11 findings, 3 high; fixes applied on film-robotbasics |
| 2026-12-23 | narration voice test, samples and plan | sonnet | 47 | 44 min | 212k | samples sent to Merijn; Supertonic 3 candidate, Chatterbox too slow |
| 2026-12-23 | four extra frames in the frame drill | sonnet | 34 | 29 min | 213k | sw-frames 270b983fe, all checks green; opus review waits for a free place |
| 2026-12-23 | measure and reduce app size | sonnet | - | - | - | app-size 45c2f581e: preload list, 0.4 s sooner first screen; opus review waits |
| 2026-12-23 | sync tries again by itself, real client browser test | sonnet | - | - | - | sync-retry 3dd9325c0, all checks green; opus review running |
| 2026-12-23 | question checker repaired, four pm modules gone through | sonnet | - | - | - | lint-all 7dd52d546; findings 475 to 464; opus review running |
| 2026-12-23 | review question checker and rewritten questions | opus | - | - | - | 3 important; 17 questions repaired; findings 464 to 440; fixes applied on lint-all |
| 2026-12-23 | review sync retry | opus | - | - | - | 2 important, 8 minor; fixes applied on sync-retry, goes in after the security release |
| 2026-12-23 | Reply exercise in lessons | sonnet | 38 | 101 min | 230k | sw-reply 7e0172c77; opus review running |
| 2026-12-23 | practice tests: answers copied from lessons | sonnet | 55 | 28 min | 182k | 40 items rewritten, new validator rule; review waits |
| 2026-12-23 | review four extra frames | opus | 30 | 50 min | 236k | 2 important; fixes applied on sw-frames |
| 2026-12-23 | lesson part starts a drill and comes back | sonnet | - | - | - | sw-drill 10873075b, all checks green; opus review running |
| 2026-12-23 | review Reply exercise | opus | - | 45 min | - | 3 important, 5 medium, 3 small; fixes applied on sw-reply |
| 2026-12-23 | review rewritten practice-test questions | sonnet | 49 | 55 min | 143k | 15 important, fixes applied on bank-copies |
| 2026-12-23 | strategy module proposal | fable | 78 | 9 min | 205k | proposal on dev, sources thin, review next |
| 2026-12-23 | history module proposal (World) | fable | - | - | - | proposal on dev, review next |
| 2026-12-23 | two pilot cases (pumps, changeover) | sonnet | 67 | 10 min | 283k | drafts on dev, blind review next |
| 2026-12-23 | World Money, topic inflation (4 lessons) | sonnet | - | - | - | drafts on branch world-money, opus review running |
| 2026-12-23 | World knowledge groundwork (subject list, old-client proof) | sonnet | - | ~20 min | - | on branch world-plumbing, 2863 pass, opus review running |
| 2026-12-23 | blind review of the pilot cases | opus | - | - | - | 40 of 46 tiers equal; three commits, both approved |
| 2026-12-23 | review strategy proposal | fable | - | - | - | topics recut, 21 model cards, sources corrected, 6 decisions became 3 |
| 2026-12-23 | review Money, inflation (4 lessons) | opus | - | - | - | two factual errors, one-sided card fixed; pattern set |
| 2026-12-23 | review history proposal | fable | - | - | - | framing fault out, facts on UN/NATO/Nobel sources, 4 decisions for Merijn |
| 2026-12-23 | World Money, topic growth and work (4 lessons) | sonnet | - | - | - | draft on branch money-growth, review running |
| 2026-12-23 | World Money, topic debt and the state (4 lessons) | sonnet | - | - | - | draft on branch money-debt, review running |
| 2026-12-23 | hard cases core and validator | sonnet | - | - | - | branch cases-core 7e50b6acd, 2921 pass; opus review running |
| 2026-12-23 | World Money, topic trade (4 lessons) | sonnet | - | - | - | draft on branch money-trade, review running |
| 2026-12-23 | review app-size | opus | - | 58 min | - | safe, gain not shown; not merged |
| 2026-12-23 | review World groundwork | opus | 43 | 21 min | 324k | ready, 16 of 16 mutations caught; merged for 792 |
| 2026-12-23 | "I know this already" (eight questions per level) | sonnet | 65 | 75 min | - | built; opus review found no lost progress |
| 2026-12-23 | review "I know this already" | opus | 83 | 42 min | 251k | 22 questions kept out, browser sections repaired, 37 of 38 mutations caught; merged for 793 |
| 2026-12-23 | review Money: debt and state | sonnet | 61 | 8 min | 330k | approved with fixes; solved blind later: 38 of 38 |
| 2026-12-23 | review Money: trade | sonnet | 72 | 8 min | 286k | no key wrong, China's side from its ministry |
| 2026-12-23 | review Money: growth and work | sonnet | 59 | 11 min | 302k | one English key repaired, closed years |
| 2026-12-23 | Money bank, 44 items | sonnet | 34 | 11 min | 292k | on money-bank |
| 2026-12-23 | blind review Money bank | sonnet | 46 | 9 min | 244k | 44 of 44 in both languages, ten items changed |
| 2026-12-23 | review core of hard cases | opus | 44 | 14 min | 297k | 33 breaks tried, 19 slipped through, now caught; term-question order bug found |
| 2026-12-23 | review drill part in lessons | opus | 65 | 119 min | 326k | three important findings, diff applied on sw-drill |
| 2026-12-23 | card stacks for every module | sonnet | 116 | 114 min | 195k | 784 lessons per language; opus review running |
| 2026-12-23 | home screen design B | sonnet | 77 | 86 min | 363k | review running |
| 2026-12-23 | model cards design and prototype | opus | 96 | 74 min | 349k | 551 models, 411 cards; six examples |
| 2026-12-23 | first "Wereld nu" pack | sonnet | 60 | 7 min | 266k | ten items; opus fact check: five need changes |
| 2026-12-23 | review home screen design B | sonnet | 67 | 48 min | 246k | good; a due "did you use it?" was unreachable, zero-medals note gone; merged for 794 |
| 2026-12-23 | review card stacks everywhere, small quiet buttons | opus | 112 | 97 min | 256k | shelf stacks opened the wrong reviews, figures under the header, small film text: fixed; merged for 795 |
| 2026-12-23 | "What you say": merges, wiring, checks | sonnet | 84 | 24 min | 488k | 3014 pass; final opus review running |
| 2026-12-23 | fact check first "Wereld nu" | opus | - | - | - | six items changed, one replaced; advice: not without a second checker |
| 2026-12-23 | Money wired (hidden), 14 lesson charts | sonnet | - | - | - | 2962 pass; final opus review running |
| 2026-12-23 | Model cards: design, list of 411, prototype | fable | - | - | - | merged as docs; found the card edge fault in v795 |
| 2026-12-23 | "Wereld nu": format, screen, storage, manual | sonnet | - | - | - | 2997 pass; opus review running |
| 2026-12-23 | Playful touches, first 24 | sonnet | - | - | - | 2960 pass; review running |
| 2026-12-23 | "What you say" final review | opus | 74 | 27 min | 208k | live as v796 after two important fixes (privacy text, microphone) |
| 2026-12-23 | Playful touches review | sonnet | 58 | 10 min | 190k | 11 kept, 12 changed, 1 cut; two facts corrected |
| 2026-12-23 | Money final review | opus | 113 | 40 min | 161k | ready for Merijn; three weakest lessons improved, bank 44/44; merged hidden |
| 2026-12-23 | Spoken gold check, microphone off when hidden | sonnet | - | - | - | 3041 pass; opus review running |
| 2026-12-23 | "Wereld nu" review | opus | 52 | 69 min | 322k | four high points fixed (a pack could run code; withdrawn items stayed); merged hidden |
| 2026-12-23 | Spoken gold review | opus | 39 | 22 min | 252k | live after fixes (recorder stayed on; rating could disappear) |
| 2026-12-24 | Hard cases: screens, storage, sync | sonnet | 81 | 88 min | 143k | 3065 pass; opus review running |
| 2026-12-24 | Phone back gesture | sonnet | 52 | 58 min | 288k | 3026 pass; opus review running |
| 2026-12-24 | Playful touches, second 20 | sonnet | - | - | - | 3110 pass; review running |
| 2026-12-24 | Back gesture review | opus | 57 | 66 min | 281k | live after fixes (session ended silently; back and cross now agree); merged for the next release |
| 2026-12-24 | World knowledge opening prepared | sonnet | 90 | 141 min | 346k | waits for Merijn's yes; opus review running |
| 2026-12-24 | Security part c brought up to date | opus | - | - | - | 3178 pass; small update 0.17 MB instead of 30; waits for the phone check |
| 2026-12-24 | Hard cases review | opus | 61 | 103 min | 316k | live after fixes (a swipe could fix a choice without warning) |
| 2026-12-24 | Playful touches review, second 20 | sonnet | 71 | 64 min | 258k | 7 kept, 12 changed, 1 cut |
| 2026-12-24 | "Structuren": contract and first topic | opus | - | - | - | pattern for three writers |
| 2026-12-24 | Long cards: measured, twenty examples shortened | sonnet | - | - | - | 3241 pass; layout around the text is the larger gain |
| 2026-12-24 | "Structuren" topic story | sonnet | - | - | - | draft; review with the other three |
| 2026-12-24 | "Structuren" topic explain | sonnet | 54 | 19 min | 252k | draft |
| 2026-12-24 | "Structuren" topic present | sonnet | - | - | - | draft |
| 2026-12-24 | Long cards review | sonnet | - | - | - | 18 of 20 repaired; all twenty need a second card |
| 2026-12-24 | World opening review | opus | 55 | 63 min | 314k | ready for Merijn's yes; three important findings fixed |
| 2026-12-24 | "Structuren" review of sixteen lessons | opus | 39 | 10 min | 354k | good after repairs; questions easy: sharpened after |
| 2026-12-24 | "Structuren" practice test, 40 items | sonnet | - | - | - | draft; fresh blind review follows |
| 2026-12-24 | "Structuren" lesson questions sharpened (97 of 102) | opus | - | - | - | fresh blind check follows |
| 2026-12-24 | "Structuren" blind check of sharpened questions | sonnet | - | - | - | 97 of 102; five with a second right answer repaired |
| 2026-12-24 | "Structuren" practice test, blind review | opus | - | - | - | 22 of 40 needed no lesson; 15 replaced, 19 sharpened |
| 2026-12-24 | Compact card layout, two variants | opus | 61 | 48 min | 298k | read cards that fit at 412 px: 69 to 97 percent; waits for the choice |
| 2026-12-24 | "Structuren" practice test, second blind check | sonnet | - | - | - | common sense 21, about 11 after repair; accepted |
| 2026-12-24 | Blind test of six live practice tests (120 items) | sonnet | - | - | - | 101 of 120 right on common sense or a tell |
| 2026-12-24 | "Onder druk": contract and first topic | opus | - | - | - | pattern for three writers |
| 2026-12-24 | Forty long examples split over two cards | sonnet | - | - | - | 3252 pass; opus review follows |
| 2026-12-24 | Pilot: sharper practice test pm.negotiate, blind tool | opus | 27 | 20 min | 308k | 35 to 31 of 40 for a blind reader; small effect, on hold |
| 2026-12-24 | Two blind readers | haiku | 2+2 | 2 min | 207k | - |
| 2026-12-24 | "Structuren": app parts, hidden wiring, open script | opus | - | - | - | 3261 pass; final review opens it on the branch |
| 2026-12-24 | "Onder druk" topic quick | sonnet | 46 | 19 min | 261k | draft; module review follows |
| 2026-12-24 | "Onder druk" topic defend | sonnet | - | - | - | draft; module review follows |
| 2026-12-24 | "Onder druk" topic hard | sonnet | - | - | - | draft; module review started |
| 2026-12-24 | "Onder druk" review of sixteen lessons | opus | - | - | - | good after repairs; blind 126 of 128, one wrong key found |
| 2026-12-24 | "Onder druk" practice test, 40 items | opus | - | - | - | draft; blind review follows |
| 2026-12-24 | "Onder druk" practice test, blind review | sonnet | - | - | - | 38 of 40; five with a second right answer repaired |
| 2026-12-24 | Split examples review | opus | - | - | - | live; 79 of 80 cards fit his phone with layout A, 62 today |
| 2026-12-24 | "Gesprek en luisteren": contract and first topic | opus | - | - | - | pattern for three writers |
| 2026-12-24 | "Gesprek" topic contact | sonnet | 44 | 18 min | 283k | draft |
| 2026-12-24 | "Gesprek" topic tension | sonnet | - | - | - | draft |
| 2026-12-24 | "Gesprek" topic ask | sonnet | - | - | - | draft; module review started |
| 2026-12-24 | "Gesprek" practice test, 40 items | opus | - | - | - | draft; blind review follows |
| 2026-12-24 | "Gesprek" review of sixteen lessons | opus | - | - | - | good after repairs; no wrong keys, five serious text faults |
| 2026-12-24 | "Onder druk" and "Gesprek" wired in, hidden | opus | - | - | - | started, on top of struct-app |
| 2026-12-24 | "Gesprek" practice test, blind review | sonnet | - | - | - | 39 of 40; six with a second answer or a missing fact repaired |
| 2026-12-24 | "Structuren" final review and opening | opus | 75 | 106 min | 360k | open; next lesson, cut-off button and nine options repaired |
| 2026-12-24 | Compact card layout review (card-room) | opus | 65 | 132 min | 266k | A and B can go live; nine faults repaired; waits for Merijn's choice |
| 2026-12-24 | Playful touches, third 22 | sonnet | 38 | 12 min | 231k | review running |
| 2026-12-24 | Long cards batch 2 (Projecten, 107 texts) | sonnet | 32 | 12 min | 210k | review running |
| 2026-12-24 | v799 release (Structuren, long and split cards) | opus (main) | - | - | - | 3274 pass, all browser suites 0 |
| 2026-12-24 | Playful touches review, third 22 | sonnet | 42 | 10 min | 193k | 9 kept, 12 changed, 1 cut |
| 2026-12-24 | Long cards batch 3 (Engineering, 93 texts) | sonnet | - | - | - | list empty; review running |
| 2026-12-24 | "Onder druk" and "Gesprek" wired in, hidden | opus | 52 | 49 min | 336k | hear first, cut-in, "Dit zat erin"; 3305 pass; final review started |
| 2026-12-24 | Long cards batch 3 review (Engineering) | sonnet | 30 | 10 min | 216k | 37 of 93 repaired, some said the reverse |
| 2026-12-24 | Design of the cheat sheet per module (Spiekkaart) | fable | - | - | - | design with checked examples; four choices for Merijn |
| 2026-12-24 | Long cards batch 2 review (Projecten) | sonnet | - | - | - | 33 of 111 repaired; no numbers lost |
| 2026-12-24 | Weak wrong options, Engineering and Projecten | sonnet x2 | - | - | - | started |
| 2026-12-24 | Weak wrong options, Projecten (5 modules) | sonnet | 33 | 11 min | 236k | too lenient: 92 of 95 only marked; blind check by opus |
| 2026-12-24 | Weak wrong options, Engineering (5 modules) | sonnet | - | - | - | too lenient: 122 of 150 only marked; blind check by opus |
| 2026-12-24 | Weld cell film in 3D, Dutch | main | - | - | - | rendered, closing card repaired, sent |
| 2026-12-24 | Weak wrong options, Projecten, blind check | opus | - | - | - | 23 of 94 questions rewritten, 5 had a second right answer |
| 2026-12-24 | Rewritten Projecten options, blind read | sonnet | - | - | - | 23 of 23, no second right answer; merged |
| 2026-12-24 | Weak wrong options, Engineering, blind check | opus | - | - | - | 30 of 108 questions rewritten; fresh read follows |
| 2026-12-24 | Weak wrong options, remaining modules | opus | - | - | - | 28 of 101 questions rewritten; fresh read follows |
| 2026-12-24 | Rewritten Engineering options, blind read | sonnet | - | - | - | 43 of 43; one second right answer and unproven shares repaired; merged |
| 2026-12-24 | Rewritten options of the remaining modules, blind read | sonnet | - | - | - | 31 of 31; merged; two texts put right by the integrator |
| 2026-12-24 | Small phone layout repairs (header, start button, contrast check) | sonnet | 66 | 112 min | 226k | mostly waiting for the browser queue; looked at by the integrator; merged |
| 2026-12-24 | Weak options in practice tests; contradictions in 8 modules | opus | - | - | - | 5 bank texts, 8 contradictions repaired; lint 0; review started |
| 2026-12-24 | Contradictions, 11 Engineering modules | opus | - | - | - | 15 repaired, among them a factor ten in compressed air; review started |
| 2026-12-24 | Review of the contradiction repairs; answers named by content | sonnet | 34 | 14 min | 258k | 27 explanations no longer point by place; new lint rule byplace (needs an opus look) |
| 2026-12-24 | Review of 15 Engineering repairs, Dutch of five modules read | sonnet | - | - | - | all 15 right; 3 Dutch slips repaired; merged into dev |
| 2026-12-24 | Security read since v786 | opus | - | - | - | sound; damaged stored value could stop the app at start, repaired; 4 proposals; review started |
| 2026-12-24 | Queue of nine small repairs | sonnet | - | - | - | 6 repaired, 3 reports; about 125 bank items call a rejected answer "also defensible"; follow-up on close-fix |
| 2026-12-24 | Hard cases: plan for nine, first two written | sonnet | - | - | - | validator 0 errors; blind review started |
| 2026-12-24 | Contradictions, 9 grid and IT modules | opus | - | - | - | 27 rows repaired; one safety sentence also stands in the switchgear lesson and film; review plus repair started |
| 2026-12-24 | Merge and review of 43 Projecten repairs; lint byplace rewritten | opus | 71 | 28 min | 353k | merged into dev; question lint total 0 |
| 2026-12-24 | Final review, two Speaking modules opened | opus | 78 | 150 min | 147k | merged into dev for v801 |
| 2026-12-24 | Blind review of cases ovenlager and golive | opus | 52 | 19 min | 246k | good after repairs; 8 rewritten options need a blind check |
| 2026-12-24 | Nine model card drafts and a page with fifteen | opus | 54 | 75 min | 307k | shown to Merijn; second reader next |
| 2026-12-24 | Hard cases overdracht and proefje written | sonnet | 49 | 26 min | 265k | blind review next |
| 2026-12-24 | "Also defensible": 554 bank items read, 366 lose the mark | opus | 69 | 33 min | 155k | conflicts with dev, back to the same agent |
| 2026-12-24 | Design: everything in cards | fable | 74 | 82 min | 292k | one or two choices for Merijn |
| 2026-12-24 | Playful touches, fourth batch (20 lessons) | sonnet | 54 | 114 min | 259k | reviewed by the integrator, three wordings changed, merged |
| 2026-12-24 | Switchgear interlock sentence, review of 27 grid and IT repairs | opus | 57 | 56 min | 313k | merged; film re-render by the integrator, upload by Merijn |
| 2026-12-24 | "Dit ken ik al" as cards, 30 XP, all levels | opus | 98 | 115 min | 353k | built; opus review running |
| 2026-12-24 | Review of the storage and sync hardening | opus | 49 | 75 min | 284k | merge; four small gaps repaired; healthy states proved identical |
| 2026-12-24 | Best-answer questions: 499 read, 391 stay, 176 explanations say why the best wins | opus | 56 | 24 min | 205k | review next |
| 2026-12-24 | Review of four hard cases (two partly blind) | opus | 25 | 9 min | 224k | good after repairs; one more truly blind look running |
| 2026-12-24 | Truly blind look at two cases (shuffled, no hints) | opus | - | 3 min | - | useful; repairs sent back |
| 2026-12-24 | Review of 176 best-answer explanations and 108 removed labels | opus | 41 | 21 min | 343k | merge; 9 repairs, 2 labels back |
| 2026-12-24 | 38 best-answer questions in eight Projects banks | sonnet | 30 | 24 min | 349k | blind review next |
| 2026-12-24 | Hard cases lasstroom and aansluiting written | sonnet | 51 | 14 min | 241k | blind review next |
| 2026-12-24 | Blind review of 38 Projects best-answer questions | opus | 25 | 10 min | 255k | 37 of 38 best equal; 21 repaired; second blind look by the integrator |
| 2026-12-24 | Blind review of cases lasstroom and aansluiting | opus | 31 | 11 min | 195k | 12 of 12 best found; five options rewritten, looked at blind by the integrator |
| 2026-12-24 | Second reader of 15 model cards, watermelon card added | opus | 48 | 58 min | 285k | 11 repaired; merged as drafts; building into lessons next |
| 2026-12-24 | 30 best-answer questions in seven Engineering banks | sonnet | 40 | 24 min | 290k | blind review next |
| 2026-12-24 | Review of "Dit ken ik al" as cards | opus | 62 | 62 min | 313k | ready; one screen reader gap repaired; 600 random histories sound |
| 2026-12-24 | Hard cases modem, wiezei and aanvoerder written | sonnet | 38 | 15 min | 269k | blind review next |
| 2026-12-24 | Blind review of 30 Engineering questions | opus | 40 | 21 min | 302k | 27/30 blind, 8 repaired, second look 8/8 |
| 2026-12-24 | 25 best-answer questions in six more Engineering banks | sonnet | 35 | 40 min | 268k | reviewed |
| 2026-12-24 | Blind review of those 25 | opus | 21 | 8 min | 264k | 24/25 blind, 9 repaired, second look 9/9 |
| 2026-12-24 | Blind review of cases modem, wiezei, aanvoerder | opus | 30 | 19 min | 261k | 16/18 best found, texts repaired, second look all best answers |
| 2026-12-24 | 23 best-answer questions in the last six Engineering banks | sonnet | 31 | 21 min | 287k | blind review next |
| 2026-12-24 | Blind review of the last 23 Engineering questions | opus | 26 | 13 min | 297k | 23/23 blind, 16 repaired, second look 16/16 |
| 2026-12-24 | Module page as contents page | opus | 93 | 145 min | 183k | built; review running |
| 2026-12-24 | Nine hard cases into the app | opus | 61 | 125 min | 301k | built, 3678 texts equal to the drafts; review running |
| 2026-12-24 | Thirteen model cards into lessons | opus | 86 | 187 min | 159k | built; review running |
| 2026-12-24 | Everything in cards, steps 1 and 2 (card run, Ophalen) | opus | - | - | - | built; review running |
| 2026-12-24 | Review of the module page | opus | - | - | - | approved after 8 repairs |
| 2026-12-24 | History design: four turning points | fable | - | - | - | done, 3 choices for him |
| 2026-12-24 | Review of Ophalen in cards | opus | - | - | - | approved, one double XP repaired, swipe back added |
| 2026-12-24 | Vague questions: standard, sample, three Projects modules | opus | - | - | - | 32% unclear in the sample; 152 rewritten; review running |
| 2026-12-24 | Review of 13 model cards in lessons | opus | - | - | - | approved after eight repairs; 9,888 halfway situations equal |
| 2026-12-24 | Clear questions: measure, plan, formats, run | sonnet | - | - | - | 173 rewritten; review running |
| 2026-12-24 | Clear questions: itproject, devops, scaled, agile | sonnet | - | - | - | 106 rewritten; review running |
| 2026-12-24 | Review clear questions measure, plan, formats, run | sonnet | - | - | - | approved after 55 repairs |
| 2026-12-24 | Review clear questions IT modules | sonnet | - | - | - | approved after repairs |
| 2026-12-24 | Clear questions: flow, quality, process | sonnet | - | - | - | 118 rewritten; review running |
| 2026-12-24 | Clear questions: land, close, stuck, lead | sonnet | - | - | - | 130 rewritten; review running |
| 2026-12-24 | Review of nine hard cases in the app | sonnet | - | - | - | approved, three small repairs |
| 2026-12-24 | Clear questions: last five Projects modules | sonnet | - | - | - | ~150 rewritten; review running |
| 2026-12-24 | Review clear questions land, close, stuck, lead | sonnet | - | - | - | approved after repairs |
| 2026-12-24 | Review clear questions flow, quality, process | opus | - | - | - | approved after 46 repairs; rules for Engineering |
| 2026-12-24 | Review clear questions, last five Projects modules | sonnet | - | - | - | approved after repairs |
| 2026-12-24 | Clear questions: maintenance, improve, drawings, mechanics | sonnet | - | - | - | 133 rewritten; review running |
| 2026-12-24 | Clear questions: safety, spc, reliability, power | sonnet | - | - | - | 158 rewritten; strict review running |
| 2026-12-24 | Clear questions: five Speaking modules | sonnet | - | - | - | 176 rewritten; review running |
| 2026-12-24 | Review clear questions maintenance, improve, drawings, mechanics | sonnet | - | - | - | approved after 26 repairs |
| 2026-12-24 | Strict review safety, spc, reliability, power | opus | - | - | - | approved after 41 repairs; order after an accident corrected in the lesson |
| 2026-12-24 | Review clear questions Speaking | sonnet | - | - | - | approved after 40 repairs |
| 2026-12-24 | Clear questions: joining, machining, fluids | sonnet | - | - | - | 156 rewritten; review running |
| 2026-12-24 | Clear questions: itbasics, ot, cyber, industry40 | sonnet | - | - | - | 180 rewritten; review running |
| 2026-12-24 | Review clear questions joining, machining, fluids | sonnet | - | - | - | approved after 19 repairs |
| 2026-12-24 | Review clear questions itbasics, ot, cyber, industry40 | sonnet | - | - | - | approved after 52 repairs |
| 2026-12-24 | Clear questions: nine Projects banks, near copies replaced | sonnet | 93 | 99 min | 308k | review running |
| 2026-12-24 | Clear questions: perf.data, world.money | sonnet | 38 | 16 min | 275k | 71 rewritten; review running |
| 2026-12-24 | Review clear questions perf.data, world.money | sonnet | - | - | - | approved after 13 repairs; facts checked |
| 2026-12-24 | Clear questions: moulding, lines, cost | sonnet | - | - | - | 190 rewritten; review running |
| 2026-12-24 | Review nine Projects banks | sonnet | - | - | - | approved; 13 near copies replaced |
| 2026-12-24 | Clear questions: five power grid modules | sonnet | - | - | - | 159 rewritten; strict review running |
| 2026-12-24 | Review moulding, lines, cost and the cyber law correction | sonnet | - | - | - | approved after repairs; law checked in Stb. 2026, 187 |
| 2026-12-24 | Build the subject page (design D) | sonnet | 166 | - | 305k | built; opus review running |
| 2026-12-24 | Strict reader of the grid lesson questions | opus | - | - | - | 36 repaired, safety points, merged in next-810 |
| 2026-12-24 | Clear questions: Speaking and Engineering test banks (10 of 11) | sonnet | - | - | - | about 132 changed; own marks not recorded; strict second reader runs |
| 2026-12-24 | Ophalen swipe back + practice tests in cards | opus | 131 | - | 191k | piece 1 in next-810; piece 2 (cards-2) to opus review |
| 2026-12-24 | Clear questions: eight Engineering test banks | sonnet | - | - | - | 123 changed, 4 near copies replaced; strict reader runs |
| 2026-12-24 | Second stricter round: pm.run, intake, plan, stuck, lead | opus | - | - | - | 227 of 649 rewritten (35%), 45 feedback only; fresh reader runs |
| 2026-12-24 | Strict reader: eight Engineering test banks | opus | - | - | - | 66 questions + 37 feedbacks repaired; crane-hook item replaced; merged in next-811 |
| 2026-12-24 | Strict review of the subject page | opus | 71 | - | 362k | ready; own turn replaced by flipTo, scroll place, tests restored; merged in next-811 |
| 2026-12-24 | Clear questions: eleven Projects test banks | sonnet | - | - | - | 233 of 444 changed; strict reader next |
| 2026-12-24 | Strict reader: six Engineering test banks | opus | - | - | - | 175 of 244 changed (also feedback); safety checked with sources; cold second reading next |
| 2026-12-24 | Fresh reader: lesson questions of run, intake, plan, stuck, lead | opus | 46 | 13m | 232k | 64 of 649 repaired, BATNA error found; merged in next-812 |
| 2026-12-24 | Cold second reading: Speaking tests and 196 Engineering items | opus | 56 | 28m | 229k | 63 of 398 changed; merged in next-812 |
| 2026-12-24 | Strict reader: eleven Projects test banks | opus | 47 | 30m | 241k | 181 of 444 changed (33 unclear), one wrong question (perform b15); cold second reading next |
| 2026-12-24 | Second round: lesson questions of the five Speaking modules | opus | - | - | - | 119 of 621 changed (95 unclear); fresh reader next |
| 2026-12-24 | Second round: lesson questions of consult, negotiate, outside, perform, portfolio | opus | - | - | - | 237 of 556 changed (146 unclear); fresh reader next |
| 2026-12-24 | Second round: lesson questions of analyse, approach, measure, formats, land | opus | - | - | - | 143 of 600 rewritten, 20 feedback only; fresh reader next |
| 2026-12-24 | Fresh reader: Speaking lesson questions | opus | - | - | - | 80 of 621 repaired; merged in next-812 |
| 2026-12-24 | Strict review of practice tests in cards | opus | 60 | 100m | 304k | 8 faults repaired (lost offline file, empty hand-in card, lost test, double tap); merged in next-812 |
| 2026-12-24 | Cold second reading: eleven Projects tests, strict first reading of run, plan, intake, analyse | opus | 63 | 39m | 304k | 94 changed; last reader does the 75 rewritten and five more banks |
| 2026-12-24 | Fresh reader: lesson questions of analyse, approach, measure, formats, land | opus | - | - | - | 62 of 600 repaired; merged in next-812 |
| 2026-12-24 | Fresh reader: lesson questions of consult, negotiate, outside, perform, portfolio | opus | 64 | 36m | 269k | 54 questions + 99 explanations repaired; two lesson errors found, fixed by integrator |
| 2026-12-24 | Clear questions: seven Engineering test banks (moulding to industry40) | opus | - | - | - | 254 of 302 changed (130 unclear); fresh reader next |
| 2026-12-24 | Last reading: Projects tests (measure, approach, formats, land, close strict; 72 rewritten items cold) | opus | - | - | - | 65 repaired, 72 of 72 rewritten items clear; merged in next-813 |
| 2026-12-24 | Fresh reader: seven Engineering test banks (moulding to industry40) | opus | 55 | 28m | 242k | 27 of 302 repaired, two wrong keys from the rewrite found and fixed; merged in next-813 |
| 2026-12-24 | Second round: lesson questions of close, agile, scaled, devops, itproject | opus | 81 | 54m | 233k | 450 of 590 rewritten (380 unclear); fresh reader next |
| 2026-12-24 | Second round: lesson questions of moulding, lines, cost, drawings, mechanics | opus | - | - | - | 284 of 782 changed (203 unclear); fresh reader next |
| 2026-12-24 | Second round: lesson questions of process, spc, reliability, machining, joining | opus | - | - | - | 341 of 761 changed (230 unclear); fresh reader next |
| 2026-12-24 | Second round: lesson questions of safety, quality, flow, maintenance, improve | opus | 53 | 44m | 231k | 349 of 653 changed (302 unclear); fresh reader next |
| 2026-12-24 | Fresh reader: devops, itproject, scaled, agile, close lesson questions | opus | - | - | - | 46 of 590 repaired, one wrong key found; merged in next-813 |
| 2026-12-24 | Fresh reader: safety, improve, quality, flow, maintenance lesson questions | opus | 71 | 20m | 169k | 87 of 653 repaired; permit order corrected with HSE sources; merged in next-813 |
| 2026-12-24 | Fresh reader: drawings, mechanics, cost, moulding, lines lesson questions | opus | - | - | - | 186 of 782 repaired; options that differed between Dutch and English found; merged in next-813 |
| 2026-12-24 | Second round: lesson questions of Data and Money | opus | - | - | - | 80 of 274 changed (53 unclear); fresh reader next |
| 2026-12-24 | Clear questions: last seven test banks (five grid banks, data, money) | opus | - | - | - | 219 of 287 changed; fresh reader next |
| 2026-12-24 | Second round: lesson questions of itbasics, ot, cyber, industry40, fluids, power | opus | - | - | - | 263 of 716 changed (147 unclear); fresh reader next |
| 2026-12-24 | Compare Dutch and English questions, Projects and Speaking | sonnet | - | - | - | 45 English texts repaired, no wrong key; only two modules read in full, rest screened by script |
| 2026-12-24 | Build: 'Heb je het gebruikt?' in cards (step 5) | sonnet | - | - | - | built with 8 new tests; opus review next (stored data, shared card run) |
| 2026-12-24 | Fresh reader: Data and Money lesson questions | opus | 60 | 15m | 169k | 51 of 274 repaired, facts checked with sources; merged in next-813 |
| 2026-12-24 | Fresh reader: spc, reliability, machining, process, joining lesson questions | opus | - | - | - | 252 of 761 repaired, one wrong key, ISO 14253-1 card corrected; merged in next-813 |
| 2026-12-25 | Source of the retired film on five safety rules corrected (tester before and after) | sonnet | - | - | - | film is not in the app since 6 Dec, nothing to upload |
| 2026-12-25 | Read eleven modules (Speaking + six Projects) in Dutch beside English | sonnet | - | - | - | 2,082 read, 12 English texts repaired, no wrong key |
| 2026-12-25 | Read twelve Projects modules in Dutch beside English | sonnet | - | - | - | 1,890 read, 17 repaired, no wrong key |
| 2026-12-25 | Fresh reader: last seven test banks | opus | - | - | - | 38 of 287 repaired; proof of a dead cable and acetylene urgency corrected with sources; merged in next-813 |
| 2026-12-25 | Read ten Engineering modules in Dutch beside English | sonnet | - | - | - | 1,836 read, 24 repaired, no wrong key |
| 2026-12-25 | Read five grid modules in Dutch beside English | sonnet | - | - | - | 761 read, 11 English texts repaired, no wrong key |
| 2026-12-25 | Cold sample of 200 questions (seed 20261225) on 813 | opus | - | - | - | 178 clear, 16 second reading, 7 vague; short questions without a scene are worst; repairs in clear3-* |
| 2026-12-25 | Fresh reader: fluids, power, industry40, ot, cyber, itbasics lesson questions | opus | - | - | - | 204 of 716 repaired; NIS2 director fine, oil temperature, NPSH margin corrected |
| 2026-12-25 | Review of 'Did you use it?' in cards | opus | - | - | - | nine points repaired, among them an answer and note from two devices; merged in next-813 |
| 2026-12-25 | Model cards for approach and landing (15) | sonnet | - | - | - | built; review next |
| 2026-12-25 | Third round: eight Engineering modules (grid, transformers, reliability, flow, spc) | opus | - | - | - | 598 read, 87 not clear, 168 repaired; fresh reader next |
| 2026-12-25 | Model cards for leading people (16), shapes rings and stack | sonnet | - | - | - | built; review by opus |
| 2026-12-25 | Fresh reader: third round grid modules | opus | - | - | - | 153 of 168 clear at once, 32 repaired, one question with two right options |
| 2026-12-25 | Third round: Speaking, Projects, perf.data (26 modules) | opus | - | - | - | 441 items changed, 182 of them unclear, the rest thin feedback; fresh reader next |
| 2026-12-25 | Fresh reader: Speaking, Projects, perf.data round three | opus | - | - | - | 171 of 182 clear at once, 39 of 441 repaired, no wrong key |
| 2026-12-25 | Third round: other eighteen Engineering modules | opus | - | - | - | 1,185 read, 307 repaired; fresh reader next |
| 2026-12-25 | Review of fifteen model cards (approach, landing) | opus | - | - | - | 13 repaired, new shape stairs; merged in next-814 |
| 2026-12-25 | Fresh reader: other eighteen Engineering modules, round three | opus | - | - | - | 288 of 307 clear at once, 31 repaired, one second right option, one safety order put right |
| 2026-12-25 | world.how, topic Fire and energy (four lessons, 36 questions, 3 model cards), draft | sonnet | - | - | - | written; opus review next |
| 2026-12-25 | Second cold sample, 200 questions and 30 terms (seed 20261226) | opus | - | - | - | 87% clear at once, 13% not (3 vague); 33% not clear in the five grid modules and in very short questions |
| 2026-12-25 | Review of world.how topic Fire and energy | opus | - | - | - | nearly every question rewritten, burns/battery/power strip advice put right against Brandweer and Thuisarts; ready as pattern, fresh cold read before merge |
| 2026-12-25 | Review of sixteen model cards (leading people) | opus | - | - | - | 13 repaired, one moved; merged in next-814, drawings split over two files |
| 2026-12-25 | Model cards for measuring and analysing: 7 of 14, the rest needs new shapes | sonnet | - | - | - | opus reviews the 7 and builds the shapes |
| 2026-12-25 | World knowledge opening on next-814: merge finished, way-back test against 812, layout at large text | opus | - | - | - | ready; dated facts checked separately |
| 2026-12-25 | Round four: short questions in 41 modules | opus | - | - | - | 1,120 read, 287 rewritten; fresh reader next |
| 2026-12-25 | world.how, topic Weather (four lessons, 36 questions, 4 model cards), draft | sonnet | - | - | - | written; review next |
| 2026-12-25 | Cards step 6: the speaking round as one card that turns | opus | - | - | - | built, 14 new tests; opus review next |
| 2026-12-25 | Fact check of every dated figure in world.money | sonnet | - | - | - | about 60 facts at the source, two out of date and repaired |
| 2026-12-25 | Fresh reader: short questions round four, five leadership cases | opus | - | - | - | 262 of 287 clear at once, 30 repaired; merged |
| 2026-12-25 | Model cards measuring and analysing: seven reviewed, seven new with six new shapes | opus | - | - | - | 14 cards; independent review of the shapes next |
| 2026-12-25 | Review of world.how topic Weather | opus | - | - | - | thunder advice completed (Met Office, NWS, KNHB), attribution studies put right, almost all questions rewritten; two cards wait for a drawing |
| 2026-12-25 | world.how, topic The body (26 micro lessons, 40 questions, 3 model cards), draft | sonnet | - | - | - | written; medical and question review next |
| 2026-12-25 | Round four of clearer questions: five grid modules and 42 from the sample | opus | - | - | - | 641 lesson questions read, 420 not clear, 470 lesson questions changed; two fresh readers next |
| 2026-12-26 | world.how, topic Chips, internet and AI (20 micro lessons, 40 questions, 4 model cards), draft | sonnet | - | - | - | written; review next |
| 2026-12-26 | Fresh reader: gridbasics, gridops, gridplanning | opus | - | - | - | 251 read, 234 clear at once, 0 vague, 96 repaired (mostly terms and English); merged |
| 2026-12-26 | Review: the speaking round as one card | opus | - | - | - | one round-skipping fault and seven smaller repaired; merged |
| 2026-12-26 | Fresh reader: transformers, switchgear, 42 from the sample | opus | - | - | - | 287 read, 266 clear at once; one question with two right answers, two safety orders repaired; merged |
| 2026-12-26 | Review of world.how topic The body | opus | - | - | - | six safety gaps repaired (adrenaline pen first, concussion, resuscitation, stroke signs), nearly all questions rewritten; two cards wait for a drawing |
| 2026-12-26 | Review of world.how topic Chips, internet and AI | opus | - | - | - | export rules and IEA figures brought up to date, 26 of 40 questions rewritten; one drawing wanted |
| 2026-12-26 | Third honest sample: 200 questions and 60 from the grid modules | opus | - | - | - | 87% clear; lessons 94% (was 89), grid 92% (was 67), test banks 66% (was 82, small sample): banks are next |
| 2026-12-26 | Model cards eng.improve and eng.flow: seven cards, nine drawings specified | sonnet | - | - | - | drawings by opus next |
| 2026-12-26 | Independent review of 14 model cards and six shapes | opus | - | - | - | 5 good, 9 repaired; found that Chrome paints the back of model cards askew (live too), repaired |
| 2026-12-26 | Cold read of all four world.how topics, 156 questions | opus | - | - | - | 149 clear at once, no wrong key, burns and escape advice sharpened |
| 2026-12-26 | Test bank of world.how, 48 questions with short cards (median 59 words) | sonnet | - | - | - | opus review next |
| 2026-12-26 | Repair of the 53 questions marked by the third sample | opus | - | - | - | 31 lesson, 22 bank; fresh reader next |
| 2026-12-26 | Fresh read of the 53 repaired questions | opus | - | - | - | 48 clear, 5 doubtful, no wrong key; all repaired |
| 2026-12-26 | Review of the world.how test bank, with blueprint | opus | - | - | - | 34 of 48 clear at first; all repaired, order pen/112 put right |
| 2026-12-26 | Cold read of the world.how test bank | opus | - | - | - | 44 of 48 clear, 4 reread, no wrong key; five rewritten |
| 2026-12-26 | Pilot: five test banks on short cards (215 items) | opus | - | - | - | about 100 words per card to 60; blind comparison next |
| 2026-12-26 | Blind comparison of old and short test questions, two readers | opus | - | - | - | clear 62% to 87%, giveaways 25 to 6, thinking 2.6 to 2.2: the others follow, with a rule on difficulty |
| 2026-12-26 | The five short banks made harder without growing (76 items) | opus | - | - | - | own marks: thinking 2.5 to 2.8; fresh reader next |
| 2026-12-26 | Short test banks pm.consult, outside, negotiate, stuck, devops | sonnet | - | - | - | too short, telegram style (45-49 words); rewrite by opus; writers of banks from now on opus |
| 2026-12-26 | Fresh reading of the five short banks, 216 items | opus | - | - | - | 208 clear (96%), thinking 2.6, tempting 1.7, no wrong key; 19 repaired |
| 2026-12-26 | Six drawings and model cards of world.how | opus | - | - | - | fire triangle, fronts, plume, circulation, risk dots, position; looked at, good |
| 2026-12-26 | Short test banks eng.improve, flow, quality, process, spc | opus | - | - | - | 200 of 204 rewritten, about 90 to 62 words per card; fresh reader next |
| 2026-12-26 | Rewrite of the five telegram-style Projects banks | opus | - | - | - | whole sentences, about 70 words per card; an unlawful runner-up (joint terms with competitors) taken out; fresh reader next |
| 2026-12-26 | Fresh reading of the five Lean banks, 204 items | opus | - | - | - | 200 clear (98%), one wrong key repaired |
| 2026-12-26 | Fresh reading of the five Projects banks, 204 items | opus | - | - | - | 192 clear (94%); 60 repaired, among them two sums that did not fit and a too weak key |
| 2026-12-26 | Last cold read of 97 repaired bank questions | opus | - | - | - | 95 clear (98%); 19 repaired, 16 of them English only |
| 2026-12-26 | Nine Lean drawings, five cards redrawn, nine questions as cases | opus | - | - | - | all checks green; opus review with cold read next |
| 2026-12-26 | world.how wired into the app, drawing code reviewed | opus | - | - | - | 16 lessons, 88 parts, 156+48 questions, 15 cards; tests green |
| 2026-12-26 | Review of the Lean model cards with cold read | opus | - | - | - | pictures true; three cards gave an answer away, three order questions made firm |
| 2026-12-26 | Cards plan step 7: the screens after a speaking round | sonnet | - | - | - | built, unit tests green, smoke 191 of 192 on a busy machine; opus review next |
| 2026-12-26 | Review of world.how wiring and new texts | opus | - | - | - | nothing lost in the move; five wordings repaired; ready |
| 2026-12-26 | Model cards of the Quality module, three of ten | sonnet | - | - | - | seven wait for new drawings (model-shapes-wanted-6) |
| 2026-12-26 | Short test banks pm.lead, perform, portfolio, itproject, agile, scaled | opus | - | - | - | 240 rewritten, about 80 to 62 words; fresh reader next |
| 2026-12-26 | Fresh reading of six Projects banks, 240 items | opus | - | - | - | 233 clear (97%); 42 repaired, 87 more in English only |
| 2026-12-26 | Short test banks eng.maintenance, safety, drawings, mechanics, moulding, cost | opus | - | - | - | 252 rewritten, about 90 to 67 words; fresh reader next |
| 2026-12-26 | Short test banks eng.itbasics, cyber, ot, industry40, lines | opus | - | - | - | 211 of 212 rewritten; fresh reader next |
| 2026-12-26 | Last cold read of 42 repaired Projects questions | opus | - | - | - | 39 clear; six repaired; English of all 240 read |
| 2026-12-26 | Three Quality cards reviewed, seven more drawn (modelquality.js) | opus | - | - | - | all ten cards there; opus review next |
| 2026-12-26 | Short test banks eng.gridbasics, gridops, gridplanning, switchgear, transformers | opus | - | - | - | 195 of 200 rewritten; N-1 rule changed on 1 Jan 2026 found; fresh reader next |
| 2026-12-26 | Review of the screens after a speaking round | opus | - | - | - | day of counting, clock set back, damaged record and account switch repaired; smoke 194 ok |
| 2026-12-26 | Fresh reading of six factory banks, 252 items | opus | - | - | - | 247 clear (98%); 38 repaired, five of them made safer |
| 2026-12-26 | Fresh reading of five IT and line banks, 212 items | opus | 33 | 24 min | 328k | 203 clear (96%), no wrong key; 61 repaired |
| 2026-12-26 | Last cold reading of 85 changed questions | opus | - | - | - | 83 clear; one shared cause in a safety question repaired |
| 2026-12-26 | Fresh reading of five power grid banks, 200 items | opus | - | - | - | 192 clear (96%), 15 given away; about 65 repaired; transformer scene made safe |
| 2026-12-26 | Short test banks speak.structure, words, talk, voice, pressure | opus | 69 | 40 min | 148k | 201 of 202 rewritten; fresh reader next |
| 2026-12-26 | Last cold reading of 72 changed grid questions | opus | - | - | - | 69 clear, all keys agree; 11 repaired |
| 2026-12-26 | Fresh reading of five speaking banks, 202 items | opus | - | - | - | 186 clear (92%); 44 repaired, seven were a matter of taste |
| 2026-12-26 | Last cold reading of 44 speaking questions and 14 light voice items | opus | - | - | - | 41 clear; 8 repaired, 8 made harder |
| 2026-12-26 | Version 816 checked and pushed | integrator | - | - | - | all suites 0, smoke 194 ok |
| 2026-12-26 | Honest cold sample of 200 questions (version 817) | opus | 14 | 6 min | 201k | 87.5% clear; rewritten banks 91%, eleven banks not yet rewritten 64% |
| 2026-12-26 | Review of the Quality model cards | opus | - | - | - | ready; pre-control rule for two yellows put right, five more repairs |
| 2026-12-26 | Short test banks pm.intake, approach, plan, measure, analyse | opus | - | - | - | 213 rewritten; fresh reader next |
| 2026-12-26 | Short test banks pm.run, land, close, formats; world.money and perf.data trimmed | opus | - | - | - | 194 of 247 changed; fresh reader next |
| 2026-12-26 | Lesson questions that give their answer away: search script and first repairs | opus | - | - | - | 300 real of 1031 found; 108 lesson and 7 bank items repaired; 223 left |
| 2026-12-26 | Fresh reading of six banks (projects, money, data), 247 items | opus | - | - | - | 237 clear (96%); no wrong key; 47 repaired; penalty question checked against the law |
| 2026-12-26 | Fresh reading of five Projects banks, 213 items | opus | - | - | - | 200 clear (94%); no key mismatch; five errors of fact or logic and 62 items repaired |
| 2026-12-26 | Fresh reading of 101 repaired lesson questions and 7 bank items | opus | - | - | - | 104 of 108 clear, keys right; 32 repaired; giveaway script and apply script tested |
| 2026-12-26 | Model cards pm.consult and pm.stuck (14) | sonnet | 129 | 142 min | 163k | done; opus review running |
| 2026-12-26 | Last cold reading of 110 repaired bank items | opus | - | - | - | 106 clear; one second good answer; two sums made simpler; 39 repaired |
| 2026-12-26 | Compact lesson card merged up, switch removed, answer painted straight after a turn | opus | - | - | - | done; opus review running |
| 2026-12-26 | Lesson questions that give their answer away, round two (223) | opus | - | - | - | all rewritten; two fresh readers next |
| 2026-12-26 | Cards step 8: recordings, replies and drill inside lessons turn | sonnet | - | - | - | done; 120 random runs store the same as before; opus review running |
| 2026-12-26 | Review of the 14 cards for consulting and stuck projects | opus | 75 | 43 min | 295k | ready; order of acting in Cynefin, open gate and source lines repaired; two lessons completed |
| 2026-12-26 | Fresh reading of 105 Engineering lesson questions, round two | opus | - | - | - | 103 clear, key matched on all; 24 repaired |
| 2026-12-26 | Fresh reading of 118 lesson questions of the other subjects, round two | opus | - | - | - | 111 clear; seven second good answers and two feedback errors repaired; 24 changed |
| 2026-12-26 | Last cold reading of 55 lesson questions | opus | - | - | - | 51 clear, 19 repaired, 15 of them made less easy |
| 2026-12-26 | world.earth, topic The map (four lessons, 40 questions), draft | sonnet | - | - | - | written; opus review running |
| 2026-12-26 | Lesson questions that ask a bare rule or list: 124 got a situation | opus | - | - | - | 308 found, 79 fine as they were, 100 left (levels 2 and 1); fresh reader next |
| 2026-12-26 | Review of world.earth topic The map | opus | - | - | - | 37 of 40 clear but 13 gave themselves away; 19 rewritten; Hormuz 2026 moved out, sources replaced |
| 2026-12-26 | Fresh reading of 124 questions with a situation | opus | - | - | - | 118 clear; one unsafe order (release before support) caught before it went live; 48 repaired |
| 2026-12-26 | world.earth, topic Raw materials and water (four lessons, 40 questions), draft | sonnet | - | - | - | written; opus review running |
| 2026-12-26 | world.earth, topic People and cities (four lessons, 40 questions), draft | sonnet | - | - | - | written; opus review running |
| 2026-12-26 | Review of cards step 8 (recordings, replies, drills in lessons) | opus | - | - | - | one serious fault (microphone on without a Stop button), four small ones, all repaired |
| 2026-12-26 | Review of world.earth topic People and cities | opus | - | - | - | 11 of 40 gave themselves away; 28 new stems; migration card made even-handed, commission's advice out |
| 2026-12-26 | Review of world.earth topic Raw materials and water | opus | - | - | - | 13 of 40 gave themselves away; 28 rewritten; oil order, Groningen, waste figures corrected |
| 2026-12-26 | world.earth, topic Climate (four lessons, 40 questions), draft | sonnet | - | - | - | written; opus review running |
| 2026-12-26 | Cold reading of world.earth The map and People (80 questions) | opus | - | - | - | 76 clear; 12 repaired; four places that leaned to one side made even |
| 2026-12-26 | Last 121 lesson questions that asked a bare rule or were too easy | opus | - | - | - | all repaired; fresh reader running |
| 2026-12-26 | Review of world.earth topic Climate | opus | - | - | - | 23 rewritten; sector share, warming figures and sea defence conditions corrected; polder question no longer picks a policy |
| 2026-12-26 | Fresh reading of the last 121 lesson questions | opus | - | - | - | 114 clear, 0 vague; 43 changed, eight too close to a test question, four safety texts sharper |
| 2026-12-26 | Cold reading of world.earth Raw materials and Climate (80 questions) | opus | - | - | - | 77 clear; 12 repaired; three terms and four one-sided sentences set right |
| 2026-12-26 | Cold sample 5 (200 random questions) | opus | - | - | - | 189 clear, but this reader is milder: same reader gives sample 4 95% too, so no measurable gain since then; 23 give themselves away |
| 2026-12-26 | Practice-test bank of world.earth (48 questions) | opus | - | - | - | written; fresh reader running |
| 2026-12-26 | Review of the compact lesson card | opus | - | - | - | one middle fault (card slid under the header), four small, repaired; ready |
| 2026-12-26 | World: Earth and map built into the app | sonnet | - | - | - | 16 lessons in; six opening lines reworded for the tests; no bank or drawings yet |
| 2026-12-26 | Fresh reading of the world.earth practice test | opus | - | - | - | 45 of 48 clear, but 36 right from the options alone; 19 repaired |
| 2026-12-26 | Projects: 160 lesson questions with better wrong options | opus | - | - | - | 1,944 read from the options alone: 1,125 sure picks, 97 percent right; 900+ left |
| 2026-12-26 | Weak spots of sample 5 in the other subjects | opus | - | - | - | 171 questions changed; one wrong rule (grid quotation in 10 working days) corrected; fresh reader running |
| 2026-12-26 | Blind options-only test of 160 Projects questions | opus | - | - | - | surely right without the question: old 94 percent, new 72; 55 rewritten again, nine second good answers removed; standard for wrong options written |
| 2026-12-26 | Guessing test, options only, all 1,188 untouched level 4 questions, twice | haiku | 4 agents, 8 to 9 each | 2 min each | 696k | 62 percent right; 426 guessed right by both with one sure = repair list |
| 2026-12-26 | Fresh reading of the 171 repaired questions in the other subjects | opus | - | - | - | 166 clear, 5 hesitant; 55 repaired; Nexus card and grid rule checked at the source |
| 2026-12-26 | Fresh check of the 55 Projects questions rewritten last | opus | - | - | - | 51 clear, 4 hesitant; 19 repaired, eight possible second good answers removed |
| 2026-12-26 | Eighteen model cards for negotiating and outside your field | sonnet | 138 | 3 h 47 min (mostly waiting) | 147k | built, opus review running |
| 2026-12-26 | Level 4 questions of Speaking and World with better wrong options | opus | - | - | - | 47 of 47 changed; fresh reader running |
| 2026-12-26 | Thirteen model cards for the map and climate of Earth | sonnet | - | - | - | built; review together with the other eighteen |
| 2026-12-26 | Level 4 Engineering questions, part B, with better wrong options | opus | - | - | - | 116 of 117 changed; fresh reader running |
| 2026-12-26 | Level 4 Engineering questions, part A, with better wrong options | opus | 42 | 24 min | 226k | 118 of 118 changed; fresh reader running |
| 2026-12-26 | Fresh reading of the 47 Speaking and World questions at level 4 | opus | - | - | - | 42 clear, 5 hesitant; blind 27 of 47 sure and right; 24 repaired, two lesson gaps closed |
| 2026-12-26 | Fresh reading of the 118 Engineering questions at level 4, part A | opus | - | - | - | 113 clear, 5 hesitant; one wrong safety key (work near live parts) corrected; 33 repaired; 64 still sure and right without the question |
| 2026-12-26 | Fresh reading of the 116 Engineering questions at level 4, part B | opus | 72 | 14 min | 192k | 114 clear; blind 43 of 116 sure and right; ransom, ICH Q13 and tank protection checked at the source |
| 2026-12-26 | Level 4 Projects questions with better wrong options | opus | - | - | - | 144 of 144 changed, 12 became best-answer questions; fresh reader running |
| 2026-12-26 | Guessing test old against new, level 4 of Engineering B, Speaking, World | haiku | 2 x 2 | 1 min each | 215k | sure and right: old 69 percent, new 35; right: 96 against 71 |
| 2026-12-26 | Guessing test of the lesson questions of world.earth | haiku | 2 | 1 min | - | see given-away list for the final review |
| 2026-12-26 | Lesson on work near live parts corrected at the source, eight questions reread | opus | - | - | - | screen or distance, not both; four doubts for a skilled electrician noted |
| 2026-12-26 | Fresh reading of the 144 Projects questions at level 4 | opus | - | - | - | 143 clear; blind 57 of 144 sure and right; 74 changed, 45 shortened |
| 2026-12-26 | Review of the eighteen model cards for negotiating and outside your field | opus | 68 | 49 min | 329k | all backs rewritten, drawings repaired; its clean-up emptied the integrator's scratchpad, rebuilt from the log; common.md now forbids rm with a star |
| 2026-12-26 | Guessing test old against new, level 4 Projects | haiku | 2 x 2 | 1 min each | 210k | sure and right: old 65 percent, new 19; right: 92 against 60 |
| 2026-12-26 | Writing plan for world.power, sixteen lessons, 55 sources opened | fable | - | - | - | committed on world-power (c42a5485d); four choices for Merijn; source run and EU topic can start |
| 2026-12-26 | Source run for world.power | haiku | 69 | 4 min | 183k | 8 confirmed at the source, 11 only on Wikipedia, 14 not found; court wording corrected |
| 2026-12-26 | world.power topic eu, four lessons in Dutch and English | sonnet | 121 | 13 min | 365k | drafted; opus review and guessing test running |
| 2026-12-26 | Review of the four EU lessons of world.power | opus | - | - | - | no figure wrong; three comparisons that taught something false replaced, both sides of enlargement and veto from one debate; blind 9 of 29, new options retested |
| 2026-12-26 | Second guessing test of the EU lessons | haiku | 2 | 1 min | 85k | 10 of 29, all factual; options looked at one by one and accepted |
| 2026-12-26 | Fourteen model cards for planning a project | sonnet | 105 | 90 min | 168k | built, eight new shapes; opus review running |
| 2026-12-26 | Model cards of pm.lead: brief was stale, cards live since 25 Dec | sonnet | 42 | 67 min | 225k | my mistake: check cardcount.mjs before a card batch; two small repairs |
| 2026-12-26 | Eighteen model cards for resources and people of world.earth | sonnet | 111 | 1 h 50 | 277k | built and reviewed |
| 2026-12-26 | Final review of the module world.earth (text, questions, bank, wiring) | opus | 69 | 29 min | 255k | can go live; origin of Groningen gas corrected, five questions repaired, welcome line shorter |
| 2026-12-26 | Review of fourteen planning cards (pm.plan) | opus | 51 | 48 min | 286k | approved after repairs; fever chart and shared buffer were wrong on content |
| 2026-12-27 | Fourteen model cards for running and closing (pm.run, pm.close) | sonnet | 83 | 53 min | 347k | built; opus review running |
| 2026-12-27 | Final review of the 31 Earth cards | opus | 82 | 41 min | 219k | approved after repair; two forecasts named by year, quake card redrawn |
| 2026-12-27 | Sixteen painting requests for world.how | sonnet | 7 | 1 min | 112k | written, checked by the integrator |
| 2026-12-27 | Twelve model cards for Agile and work formats (pm.agile, pm.formats) | sonnet | 81 | 2 h | 340k | built and reviewed |
| 2026-12-27 | Thirteen model cards for eng.spc | sonnet | 121 | 2 h 02 | 166k | built and reviewed |
| 2026-12-27 | Review of fourteen cards for running and closing | opus | 91 | 1 h 34 | 360k | approved after repair; DiD redrawn to the lesson's method, Nemawashi trees now differ |
| 2026-12-27 | Fourteen model cards for eng.reliability | sonnet | 89 | 1 h 41 | 192k | built and reviewed |
| 2026-12-27 | Twelve model cards for pm.portfolio | sonnet | 102 | 1 h 25 | 140k | built and reviewed |
| 2026-12-27 | Review of twelve cards for Agile and formats | opus | 65 | 1 h 14 | 366k | approved after repairs; 1-2-4-All now about 15 minutes, one question replaced |
| 2026-12-27 | Review of thirteen SPC cards | opus | 85 | 1 h 18 | 174k | approved after repairs; guard band wrong in substance, CUSUM example recomputed |
| 2026-12-27 | Sixteen model cards for pm.itproject and pm.scaled | sonnet | 107 | 1 h 52 | 167k | built and reviewed |
| 2026-12-27 | Eleven model cards for pm.devops | sonnet | 88 | 1 h 15 | 355k | built and reviewed |
| 2026-12-27 | Review of twelve portfolio cards | opus | 78 | 59 min | 321k | approved after repair; MSP source found, one new shape replaced by stairs |
| 2026-12-27 | Review of fourteen reliability cards | opus | 26 | 50 min | 129k | approved after repairs; PROACT credited to Charles J. Latino, economic life explained in the lesson |
| 2026-12-27 | Review of sixteen IT project and scaling cards | opus | 108 | 34 min | 87k | approved after repair; Boehm's curve marked as disputed |
| 2026-12-27 | Review of eleven DevOps cards and two facts | opus | 72 | 1 h 09 | 349k | approved after repair; ITIL 5 and the five DORA metrics confirmed at the source, six questions renewed |
| 2026-12-27 | Cold reading of the seven changed questions of 821 | opus | 2 | 1 min | 96k | four sent back and rewritten; second reader follows |
| 2026-12-27 | Second cold reading of the seven questions | opus | 2 | 1 min | 94k | no faults left; four wordings improved |
| 2026-12-27 | Cards plan step 11: hard cases and Wereld nu turn | sonnet | 54 | 1 h 12 | 269k | built and reviewed |
| 2026-12-27 | Cards plan step 9: situations, push-back and final recording as cards | sonnet | 111 | 3 h 08 | 118k | built and reviewed |
| 2026-12-27 | Twelve model cards for eng.cost | sonnet | 39 | 2 h 03 | 153k | built and reviewed |
| 2026-12-27 | Eighteen model cards for eng.itbasics and eng.industry40 | sonnet | 101 | 2 h 50 | 148k | built and reviewed |
| 2026-12-27 | Review of step 11 (turning hard cases and Wereld nu) | opus | 70 | 2 h 47 | 280k | approved after repairs; a fast second swipe skipped the back |
| 2026-12-27 | Review of twelve cost cards | opus | 67 | 1 h 13 | 349k | approved after repair; target costing redrawn with a mark-up, two questions renewed |
| 2026-12-27 | Review of eighteen IT basics and Industry 4.0 cards | opus | 91 | 1 h 19 | 156k | approved after repair; eleven cards moved to their own subject, five questions renewed |
| 2026-12-27 | Cold reading of the seven changed questions of 822 | opus | 2 | 1 min | 94k | nothing had to change; small wordings improved |
| 2026-12-27 | Review of step 9 (situations, push-back, final recording) | opus | 59 | 2 h 18 | 278k | approved after repairs; no accidental zero, the question stays in view, a stuck microphone solved |
| 2026-12-27 | Twelve model cards for eng.ot | sonnet | 101 | 52 min | 146k | built and reviewed |
| 2026-12-27 | Review of twelve plant automation cards and three facts | opus | 92 | 1 h 56 | 364k | approved after repairs; two swapped labels, Purdue 1989, deadband against the last stored value |
| 2026-12-27 | Nine model cards for eng.fluids | sonnet | 86 | 2 h 02 | 152k | built and reviewed |
| 2026-12-27 | Cards plan step 10: live conversation as cards | sonnet | 79 | 1 h 50 | 322k | built and reviewed |
| 2026-12-27 | Sixteen model cards for eng.cyber, eng.lines, eng.machining and eng.joining | sonnet | 146 | 3 h 30 | 222k | built and reviewed |
| 2026-12-27 | Review of nine pump and pipe cards | opus | 71 | 1 h 38 | 319k | approved after repairs; four cards moved to their own part, three questions renewed |
| 2026-12-27 | Review of sixteen security and workshop cards | opus | 121 | 1 h 55 | 252k | approved after repairs; six cards moved to their own part, six questions renewed |
| 2026-12-27 | Cold reading of ten changed questions | opus | 2 | 1 min | 97k | two wordings had to change, small improvements in five others |
| 2026-12-27 | Review of cards plan step 10, live conversation | opus | 67 | 3 h 29 | 265k | approved after repairs; spoken words are kept, the next card waits long enough, no request after leaving |
| 2026-12-27 | Ten model cards for eng.process | sonnet | 95 | 3 h 07 | 342k | built and reviewed |
| 2026-12-27 | Fifteen model cards for eng.gridbasics, eng.gridops and eng.power | sonnet | 130 | 2 h 22 | 194k | built and reviewed |
| 2026-12-27 | Cards plan step 12: opener, new week, listening back, look back | sonnet | 125 | 4 h 52 | 178k | built and reviewed |
| 2026-12-27 | Review of ten process technology cards | opus | 68 | 1 h 16 | 336k | approved after repairs; two cards moved to their own part, one question renewed |
| 2026-12-27 | Thirteen model cards for eng.drawings, eng.mechanics and eng.moulding | sonnet | 125 | 2 h 31 | 170k | built and reviewed |
| 2026-12-27 | Review of fifteen electricity and grid cards | opus | 91 | 2 h 01 | 194k | approved after repairs; eleven cards moved to their own part, eight questions renewed |
| 2026-12-27 | Cold reading of ten changed questions (824) | opus | 2 | 1 min | 97k | five had to change, three more made clearer |
| 2026-12-27 | Twelve model cards for eng.gridplanning, eng.switchgear and eng.transformers | sonnet | 115 | 1 h 30 | 249k | built and reviewed |
| 2026-12-27 | Review of thirteen drawings, materials and moulding cards | opus | 73 | 57 min | 326k | approved after repairs; nine questions renewed |
| 2026-12-27 | Cold reading of nine changed questions (824) | opus | 2 | 1 min | 95k | two had to change, four more made clearer |
| 2026-12-27 | Review of cards plan step 12, the small screens | opus | 91 | 4 h 09 | 344k | approved after repairs; a corrected look back survives sync, a recording that cannot play no longer locks |
| 2026-12-27 | Review of twelve grid planning, switchgear and transformer cards | opus | 104 | 2 h 07 | 193k | approved after repairs; three lesson faults corrected, Duval's borders tested against the 2002 article |
| 2026-12-27 | Cold reading of three changed grid questions | opus | 1 | 1 min | 92k | one fact wrong (sparks do give acetylene), repaired; two wordings clearer |
| 2026-12-29 | Proposals for two extra modules (interviews, data model) | opus | 52 | 11 min | 311k | both smaller than sketched; summary for Merijn, three questions |
| 2026-12-29 | Plan for world.power after the answers of 29 December | fable | 73 | 19 min | 323k | fifth topic conflict, five wars, index of five countries, grid sector; three questions |
| 2026-12-29 | Design for the sharper speaking practice, with six screens | fable | 59 | 24 min | 335k | variant of debate, own pace lines, tone apart from scores; four questions |
| 2026-12-29 | Two roads at the end of the case Live op maandag | sonnet | ? | 45 min | ? | a turning card, optional data for every case; in review |
| 2026-12-29 | world.power topic netherlands, four lessons | sonnet | 95 | 17 min | 216k | written, in review |
| 2026-12-29 | world.power topic systems, four lessons | sonnet | 75 | 14 min | 216k | written, reviewed |
| 2026-12-29 | Model cards speak.structure and speak.pressure | sonnet | 107 | 45 min | 227k | 45 cards, in review |
| 2026-12-29 | Review of world.power systems | opus | ? | ? | ? | six facts corrected, voting example both ways, backslide lighter |
| 2026-12-29 | Review of the two-roads card | sonnet | 18 | 18 min | 142k | merge; one false cost line corrected |
| 2026-12-29 | Review of world.power netherlands | opus | 55 | 23 min | 353k | six facts corrected, 19 questions with new options, ten lessons for next writers |
| 2026-12-29 | Cold reading of netherlands and systems | opus | 8 | 2 min | 132k | 61 clear, 21 second reading, 0 vague; one key in doubt (cabinet r2) |
| 2026-12-29 | world.power topic order, four lessons | sonnet | ? | ~45 min | ? | written; reviewed together with conflict |
| 2026-12-29 | Repair of 21 questions, netherlands and systems | sonnet | ? | ~15 min | ? | done, cabinet r2 rebuilt on two RVO guides |
| 2026-12-29 | Second cold reading and blind guess, three topics | sonnet | 11 | 2 min | 141k | 110 clear, 12 second reading; guess netherlands 5/12, systems 18/26, eu 17/19 |
| 2026-12-29 | world.power topic conflict, four lessons | sonnet | ? | ~50 min | ? | written; in review with order |
| 2026-12-29 | Model cards perf.data and world.money | sonnet | ? | ~100 min | ? | 43 cards, in review |
| 2026-12-29 | Cards plan step 13, the old lesson flow (pm.perform) | opus | ? | ~90 min | ? | built, stored results proven equal; in review |
| 2026-12-29 | Second repair round, eu, systems, netherlands | sonnet | ? | ~15 min | ? | 42 questions with new options |
| 2026-12-29 | Third cold reading and blind guess, eu and systems | sonnet | 9 | 2 min | 133k | 70 clear, 11 second reading; every key confirmed; guess eu 12/17, systems 17/23 |
| 2026-12-29 | Review of world.power order and conflict | opus | ? | ~40 min | ? | five facts corrected, both sides in Sudan, Falklands and the veto, 21 questions with new options |
| 2026-12-29 | Cold reading of order and conflict | sonnet | 8 | 2 min | 138k | 64 clear, 15 second reading, 4 vague; fairness remarks |
| 2026-12-29 | History design to the 29 Dec rulings and writing plan | opus | ? | ~25 min | ? | 16 lessons, five sources of trouble named, 22 facts to check |
| 2026-12-29 | Repair of order and conflict | sonnet | ? | ~15 min | ? | 46 questions, Ukraine question starts with the settled fact |
| 2026-12-29 | Review of the speaking model cards | sonnet | ? | ~100 min | ? | 44 of 45 kept, one wrong figure corrected |
| 2026-12-29 | Fifth cold reading, order and conflict | sonnet | 11 | 2 min | 131k | order 37/41 clear; conflict 30/42 |
| 2026-12-29 | Practice-test bank of world.power, 60 items | sonnet | ? | ? | ? | 0 variants; blind guess still to do |
| 2026-12-29 | Review of the data and money model cards | sonnet | ? | ? | ? | all 43 kept, sources tightened |
| 2026-12-29 | Blind reading of the world.power bank | sonnet | 9 | 1 min | 124k | 46 clear, 14 second reading; 34 of 49 guessed as answered |
| 2026-12-29 | Final round on the war questions | opus | ? | ? | ? | 42 questions rewritten, ceasefire/armistice distinction out |
| 2026-12-29 | Sixth cold reading, order and conflict | sonnet | ? | ? | ? | conflict 39/42 clear, order 34/41 clear; conflict options still give the key away |
| 2026-12-29 | Model cards for speak.talk and speak.voice | sonnet | ? | ? | ? | 31 cards |
| 2026-12-29 | Review and repair of the world.power bank | opus | ? | ? | ? | four wrong keys found, 50 of 60 changed |
| 2026-12-29 | Second blind reading of the world.power bank | sonnet | ? | ? | ? | 47 clear, 13 second reading, no key wrong |
| 2026-12-29 | Blind guess on two live banks, as a comparison | sonnet | 2 | 8 s | 92k | 72 and 83 percent on live banks against 76 percent for politics |
| 2026-12-29 | Last options round on the war questions; last clarity round on the bank | opus | ? | ? | ? | 29 questions, 13 items |
| 2026-12-29 | Source run for world.history | haiku | ? | ? | ? | 8 found, 4 partly, 12 not found |
| 2026-12-29 | world.history topic accel, 4 lessons | sonnet | ? | ? | ? | drafted, all sources opened after all |
| 2026-12-29 | Review of world.history accel | opus | ? | ~12 min | ? | 25 of 43 questions replaced; India and China causes corrected |
| 2026-12-29 | Review of the last lesson format change (step 13) | opus | 56 | 99 min | 330k | two broken deploy gates repaired, full smoke green |
| 2026-12-29 | Cold reading of world.history accel | sonnet | 8 | 1 min | 119k | 34 clear, 8 second reading, 1 vague |
| 2026-12-29 | Model cards for eng.maintenance and eng.safety | sonnet | 162 | 76 min | 311k | 42 cards; review by opus because of safety |
| 2026-12-29 | Last repairs of world.history accel after the cold reading | opus | ? | ? | ? | 20 questions |
| 2026-12-29 | world.history topic wars, 4 lessons | sonnet | ? | ? | ? | drafted |
| 2026-12-29 | Review of world.history wars | opus | ? | ? | ? | Armenian genocide card added, Serbian president replaced by a historian |
| 2026-12-29 | Cold reading of world.history wars | sonnet | ? | ? | ? | 33 clear, 9 second reading |
| 2026-12-29 | world.history topic coldwar, 4 lessons | sonnet | ? | ? | ? | drafted, all missing sources found, both Srebrenica voices in |
| 2026-12-29 | Last repairs of world.history wars | opus | ? | ? | ? | 20 questions, card texts follow |
| 2026-12-29 | Review of world.history coldwar | opus | ? | ? | ? | Korea and Vietnam as wars of their own, the 10 percent liability in |
| 2026-12-29 | Cold reading of world.history coldwar | sonnet | ? | ? | ? | 34 clear, 10 second reading |
| 2026-12-29 | Blind guess, live money lessons against History | sonnet | 4 | 12 s | 97k | live 23/24, wars 27/30, coldwar 30/32: guess step says little, dropped from cold readings |
| 2026-12-29 | world.power wired into the app | sonnet | ? | ~95 min | ? | 20 lessons, 60 items |
| 2026-12-29 | Last repairs of world.history coldwar | opus | ? | ? | ? | 13 questions, Srebrenica card more exact |
| 2026-12-29 | world.history topic empire, 4 lessons | sonnet | ? | ? | ? | drafted |
| 2026-12-29 | Review of model cards batch 28 (speak.talk, speak.voice) | sonnet | 75 | 128 min | 300k | ready, breathing picture and hook picture repaired |
| 2026-12-29 | Model cards batch 30 (speak.words 17, pm.intake 20) | sonnet | 127 | 137 min | 248k | built |
| 2026-12-29 | Review of world.history empire | opus | ? | ? | ? | two thirds of the questions rewritten, violence of 1945-46 and the Moluccans in |
| 2026-12-29 | Cold reading of world.history empire | sonnet | ? | ? | ? | 40 clear, 6 second reading |
| 2026-12-29 | Final review of world.power in the app | opus | ? | ? | ? | can go live; five questions shortened, municipalities ready for 1 Jan |
| 2026-12-29 | Review of model cards batch 29 (eng.maintenance, eng.safety) | opus | 103 | 81 min | 238k | ready; five safety sentences in the lessons corrected |
| 2026-12-29 | Model cards batch 31 (moulding, joining, machining, 23) | sonnet | ? | ? | ? | built |
| 2026-12-29 | Last repairs of world.history empire | opus | ? | ? | ? | six questions replaced, Banda told in full |
| 2026-12-29 | Review of model cards batch 30 (speak.words, pm.intake) | sonnet | 113 | 20 min | 224k | ready; 3 cards added |
| 2026-12-29 | world.history bank, 48 items | sonnet | ? | ? | ? | written; one wrong key found in its own last pass |
| 2026-12-29 | Model cards batch 32 (gridops, mechanics, switchgear, transformers, 31) | sonnet | ? | ? | ? | built |
| 2026-12-29 | Model cards batch 33 (world.power, 34) | sonnet | ? | ? | ? | built |
| 2026-12-29 | Review of model cards batch 31 | sonnet | 97 | 23 min | 360k | chip drawn the wrong way, certificate route added; 3 cards added |
| 2026-12-29 | Review of world.history bank | opus | ? | ? | ? | no wrong keys; 7 items new, survival chart and playful item out |
| 2026-12-29 | Playful touches, fifth batch (22) | sonnet | 50 | 10 min | 277k | reviewed by the integrator, 21 kept, 1 cut |
| 2026-12-29 | Cold reading of world.history bank | sonnet | 4 | 2 min | 120k | 41 clear, 7 second reading |
| 2026-12-29 | world.history wired into the app | sonnet | ? | 35 min | ? | 16 lessons; Ken in sober lessons still to solve |
| 2026-12-29 | Last repairs of the History test | opus | ? | ? | ? | done, 48 items |
| 2026-12-29 | Model cards batch 34 (pm.approach 17, pm.formats 17) | sonnet | ? | ? | ? | built |
| 2026-12-29 | Review of model cards batch 32 | opus | ? | ? | ? | voltage band, blinding, compensation corrected in lessons too |
| 2026-12-29 | Review of model cards batch 33 (world.power, 34) | opus | 112 | 33 min | 188k | all stay; EU blocking, Thorbecke, thresholds corrected |
| 2026-12-29 | Review of model cards batch 34 | sonnet | ? | ? | ? | 26 stay, 8 cut |
| 2026-12-29 | Strength film: 3.1 certificate sentence | sonnet | 39 | 26 min | 190k | rendered nl+en; waits for his upload |
| 2026-12-29 | Model cards batch 35 (world.history, 27) | sonnet | 97 | 80 min | 136k | built |
| 2026-12-29 | History round 2: sober lessons, shorter cards, test wired | sonnet | 131 | 132 min | 298k | done |
| 2026-12-29 | Twelve small faults | sonnet | 110 | 95 min | 338k | 8 repaired, 4 already right or no source |
| 2026-12-29 | Review of model cards batch 35 (world.history) | opus | ? | 35 min | ? | 25 of 27 stay, 18 changed |
| 2026-12-29 | Final review of History in the app | opus | 64 | 78 min | 186k | can go live; two gaps in the sober setting closed, 3 safety lessons marked |
| 2026-12-29 | Fresh reading of 36 changed questions | sonnet | 5 | 2 min | 117k | every answer matches the key; 31 clear, 5 second reading, repaired |
| 2026-12-29 | Playful touches, sixth batch (22) | sonnet | 31 | 6 min | 210k | reviewed by the integrator, 17 kept, 5 cut |
| 2026-12-29 | Cheat sheet, steps 1 to 4 | sonnet | 85 | 186 min | 326k | built; review by opus |
| 2026-12-29 | Performance waves w1 to w7 brought up to 826 | opus | ? | ? | ? | npm clean in every wave; progress of a made-up learner carries over, 0 differences; not pushed |
| 2026-12-29 | Clear questions perf.goals (211 read, 134 rewritten) | sonnet | 35 | 22 min | 320k | c49d67622 on perf-w2-clear; fresh reader started |
| 2026-12-29 | Clear questions perf.kpis (187 read, 80 rewritten) | sonnet | 29 | 22 min | 277k | 6045be211 on perf-w1-clear; fresh reader started |
| 2026-12-29 | Fresh reader and review of perf.kpis questions | sonnet | 30 | 10 min | 266k | 73 of 83 clear cold; 15 cards repaired, swappable steps fixed; read again by the integrator |
| 2026-12-29 | Fresh reader and review of perf.goals questions | sonnet | 30 | 16 min | 273k | 124 of 134 clear cold; 22 repaired, 8 of them gave the answer away |
| 2026-12-29 | Review of the cheat sheet | opus | 38 | 41 min | 230k | can go live; focus, spoken names and back repaired, 12 lines softened |
| 2026-12-29 | Clear questions perf.variation (128 read, 71 rewritten) | sonnet | 26 | 10 min | 277k | 98182ac93 on perf-w3-clear |
| 2026-12-29 | Clear questions perf.dashboards (182 read, 46 rewritten) | sonnet | 20 | 8 min | 227k | 8128f210c on perf-w4-clear |
| 2026-12-29 | Fresh reader and review of perf.variation questions | sonnet | 30 | 10 min | 256k | 69 of 71 clear cold; 21 repaired, read again by the integrator |
| 2026-12-29 | Fresh reader and review of perf.dashboards questions | sonnet | 25 | 8 min | 200k | 73 of 76 clear cold; 8 repaired, read again by the integrator |
| 2026-12-29 | Model cards perf.goals (33) | sonnet | 118 | 62 min | 194k | built, merged with the reworded questions; review by opus |
| 2026-12-29 | Clear questions perf.rhythm (142 read, 67 rewritten) | sonnet | 26 | 15 min | 296k | f74a39b1e on perf-w5-clear |
| 2026-12-29 | Model cards perf.kpis (21) | sonnet | 114 | 77 min | 180k | built, merged with the reworded questions; review by opus |
| 2026-12-29 | Clear questions perf.behaviour (141 read, 51 changed) | sonnet | 31 | 20 min | 266k | 680f49d4f on perf-w6-clear |
| 2026-12-29 | Fresh reader and review of perf.rhythm questions | sonnet | 24 | 12 min | 234k | 89 of 91 clear cold; 18 repaired, read again by the integrator |
| 2026-12-29 | Fresh reader and review of perf.behaviour questions | sonnet | 26 | 16 min | 230k | 64 of 74 clear cold; 21 repaired, read again by the integrator |
| 2026-12-29 | Cheat sheet: short browser check in the gate, model line | sonnet | 41 | 64 min | 214k | integrator review, small arrow added; merged for 828 |
| 2026-12-29 | Clear questions perf.conversation (156 read, 84 changed) | sonnet | 27 | 26 min | 274k | bb2198976 on perf-w7-clear |
| 2026-12-29 | Fresh reader and review of perf.conversation questions | sonnet | 26 | 12 min | 231k | 101 of 104 clear cold; 13 repaired, read again by the integrator |
| 2026-12-29 | Third batch of small faults (swipe on text box, large text, card backs, council card) | sonnet | 95 | 164 min | 285k | six commits on small-faults-3; reviewed by opus, merged |
| 2026-12-29 | Review of the 33 goals cards | opus | 80 | 77 min | 281k | all stay, backs rewritten in whole sentences; 1cca42112 on perf-w2-cards |
| 2026-12-29 | Model cards perf.dashboards (17) | sonnet | 63 | 34 min | 324k | 4675965b9 on perf-w4-cards; opus review |
| 2026-12-29 | Review of the 21 KPI cards | opus | 74 | 73 min | 222k | all stay; 6fd43003a on perf-w1-cards |
| 2026-12-29 | Model cards perf.variation (17) | sonnet | 77 | 72 min | 138k | 3c4f77e7a on perf-w3-cards; opus review |
| 2026-12-29 | Model cards perf.rhythm (24) | sonnet | 76 | 50 min | 175k | d78b54719 on perf-w5-cards; opus review |
| 2026-12-29 | Review of the 17 dashboards cards | opus | 75 | 36 min | 165k | all stay, all redrawn or reworded; 487f083c4 on perf-w4-cards |
| 2026-12-29 | Joined the KPI and goals waves, better English moved to wave 1 | opus | 24 | 12 min | 178k | loss check 0; one word after it: action line |
| 2026-12-29 | Review of the 17 variation cards | opus | 65 | 39 min | 168k | 16 stay, 1 cut, 7 redrawn; a1aeae0a1 on perf-w3-cards |
| 2026-12-29 | Model cards perf.conversation (14) | sonnet | 65 | 52 min | 360k | 440caf730 on perf-w7-cards; opus review |
| 2026-12-29 | Model cards perf.behaviour (18) | sonnet | 96 | 76 min | 343k | 7da1d648a on perf-w6-cards; opus review |
| 2026-12-29 | Review of the third batch of small faults | opus | 45 | 91 min | 247k | can go live with five commits on top: back warning was hidden behind the header |
| 2026-12-29 | Cold reading of the changed council question | sonnet | 1 | 1 min | 86k | clear in both languages, answers match the key |
| 2026-12-29 | Joined waves 3, 4 and 5 (variation, dashboards, rhythm) | opus | ~20 | ~27 min | ~250k | loss check 0 outside the known pointers; 4248 pass |
| 2026-12-29 | Review of the 24 rhythm cards | opus | 85 | 54 min | 232k | all stay, most redrawn; one sum in the lesson repaired after it |
| 2026-12-30 | Review of the 18 behaviour cards | opus | 88 | 107 min | 186k | 16 left, most redrawn, 4 moved away from the question they answered |
| 2026-12-30 | Review of the 14 conversation cards | opus | 66 | 113 min | 168k | all stay, all changed, 4 moved |
| 2026-12-30 | 828 into waves 1 to 5, waves 6 and 7 joined | opus | 27 | 50 min | 322k | chain w1..w7 on 828, three-way loss check 0 |
| 2026-12-30 | Review of the English 3D robot film | opus | ? | ~60 min | ? | good after two repairs; 250 mm/s part gets redone (gripper moved towards the setter) |
| 2026-12-30 | Final review of the KPI release + rollback rehearsal | opus | ? | ~75 min | ? | can go live 4 Jan; 4 tests added, runbook written |
| 2026-12-30 | Playful touches, seventh batch (20) | sonnet | 39 | 8 min | 273k | reviewed by the integrator, all 20 kept, 3 polished |
| 2026-12-30 | Cold reading of four changed questions | sonnet | 1 | 1 min | 87k | all clear, answers match; one question now names its connection |
| 2026-12-30 | Learner tests per wave, final review of perf.goals, runbook rehearsed, merges to w7 | opus | ? | ? | ? | w2 can go live; 0 failures in all waves |
| 2026-12-30 | Final review of perf.dashboards (w4) | opus | ? | ? | ? | can go live; two questions and one feedback better, month names |
| 2026-12-30 | Robot film: the 1.5 m move, joint lights, Dutch words, English final | opus | 126 | 2 h 40 | 137k | English film final (4,115 frames), Dutch ready to render |
| 2026-12-30 | Final review of perf.rhythm (w5) | opus | 62 | 37 min | 195k | can go live; two repairs |
| 2026-12-30 | Final review of perf.variation (w3) | opus | ? | ? | ? | can go live; 'loos alarm' everywhere, funnel plot checked |
| 2026-12-30 | Final review of perf.behaviour (w6) | opus | 71 | 83 min | 168k | can go live; who decides on a bonus, pointers, bill 35.592 checked |
| 2026-12-30 | Final review of perf.conversation (w7) | opus | ? | ? | ? | can go live; AP page to be opened in a normal browser first |

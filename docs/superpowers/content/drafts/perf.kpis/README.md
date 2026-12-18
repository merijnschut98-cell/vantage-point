# perf.kpis drafts (18 Dec)

New lessons for the Performance management subject, written from `docs/superpowers/content/briefs/perf-kpis-proposal.md` and reviewed one topic at a time. They are not registered in the app: how and when the subject opens (D5, D7) is still open. When the module is wired in, these files become `src/content/courses/perf/kpis.{nl,en}.js` together with the four reworked old lessons.

| File | Lessons | Level |
|---|---|---|
| `few.*.js` | perf.kpis.choose, basket, prune | Werkkennis, Gevorderd, Expert of K1 |
| `lead.*.js` | perf.kpis.chain, findlead, predict, activity | all four of K2 |
| `define.*.js` | perf.kpis.meaning, change | Basis and Gevorderd of K4 |
| `tree.*.js` | perf.kpis.drivers | Basis of K3 |
| `pictures.*.js` | data pictures (tree kind), no paintings needed | move to `src/content/courses/pictures/perf.kpis.js` |

Not written yet: K3 Gevorderd (balanced scorecard, open point 2), K4 Expert (KPI dictionary, open point 3), and the four old lessons' rework (open point 1 for their calculation recall slots).

## Notes for the rework of the old lessons

- `pm.perform.kpis` (K1 Basis): drop the closing question "when this went red last time, what did someone do differently?" (prune teaches it), and hand off the "dashboards grow" and "standardising" lines (prune/grow and basket/standard teach them). Lead and lag, pairing and the scorecard stay one line each.
- `pm.perform.kpicard` (K4 Werkkennis): drop the term "Operationele definitie" (meaning defines it) and the "on time" opening (meaning teaches it). Deming's Out of the Crisis is 1986.
- `pm.perform.tree` (K3 Werkkennis): drop the term "Driver" and the definition and driver blocks that drivers now teaches; two calculation recall items wait on open point 1.
- Terms must be unique per module: check the old lessons' terms against those in these drafts before wiring.
- The draft lessons carry plain-text cross-links ("Projecten, Meten", "Doelen en targets", "Gedrag en prikkels"); adjust to the final module titles.
- The K4 Expert lesson (dictionary) must only refer back to the "Fabrieken vergelijken" part of `change` for one rule versus a local rule, not teach it again.
- "Operationele definitie" and "Driver" are defined in the drafts and in the old lessons; keep one definition each when the old lessons move.
- To check before wiring: the 4DX note says the book's cases come from the authors' own client work; the chain example assumes a grid meter is fitted on a separate visit after the connection job (check with someone from the field).

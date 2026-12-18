# Film round: fact and wording fixes in rendered films (18 Dec)

Collected during the micro rework (12 to 13 Dec). Each item is a sentence that sits in a film's narration or captions and in the lesson text pinned to it, so it changes only with a rebuild and a re-render. Step 1 (this round): fix the film scripts and the matching lesson sentences, rebuild the films' HTML, VTTs and posters, run the guards. Step 2: render batch (Piper), listen guard. Step 3: Merijn uploads the new MP4s to R2 with wrangler (`docs/cloudflare-r2-films.md`, "Later: new films"); until then the app plays the old video, so the lesson text and the video may differ for a short time.

| # | Film / lesson | Problem | Fix |
|---|---|---|---|
| 1 | eng.gridplanning flex/contracts | CSC "largely replaced" the CBC since May 2026 | ACM added the CSC at the end of 2025; it widens the CBC options (as the reviewed text elsewhere says) |
| 2 | eng.gridplanning redundancy/levels | unconfirmed Netcode "10 minutes / 100 MW" claim; pinned sentences pointing to other lessons | remove or hedge the claim; make sentences self-contained |
| 3 | pm.agile wip | Weinberg "about 20% per extra project" | his table: about 20, 40, 60, 75% lost to switching for 2 to 5 projects |
| 4 | pm.itproject cutover | teach text states the r0 answer ("14 hours instead of 9") | reword so the film/text does not give away r0 |
| 5 | eng.quality variation, spc, capability | captions use a generic "he"; stated Cp/Cpk figures; Deming "over 90 percent" claim | neutral wording; hedge or attribute the Deming figure ("Deming estimated that most problems, often put at 85 to 94 percent, …" or drop) |
| 6 | eng.maintenance condition | film covers the whole lesson but sits on part pf; caption "8 weeks gives every 4 weeks" gives away condition r0 | move the film to the part it fits; reword the caption |
| 7 | eng.spc tampering | "funnel experiment devised by Lloyd Nelson" unconfirmed | "popularised by W. Edwards Deming in Out of the Crisis (1986)" |
| 8 | eng.lines buffers, oee_auto, pokayoke, robotbasics | "80–90% of stops under the buffer length", "micro-stops 10–20%", "visual inspection catches 80–90%" unsourced; 250 mm/s attributed to ISO 10218-1 (part unconfirmed) | hedge as rules of thumb or drop; attribute 250 mm/s to "the robot safety standards (ISO 10218)" without a part number |

## Step 1 done (18 Dec): what changed

Render pending (rebuilt page and VTTs; the MP4 on R2 is still the old one until step 2 and 3): eng.gridplanning.flex, eng.gridplanning.redundancy, pm.agile.wip, eng.quality.variation, eng.quality.spc, eng.quality.capability, eng.maintenance.condition, eng.spc.tampering, eng.lines.buffers, eng.lines.oee_auto, eng.lines.pokayoke, eng.lines.robotbasics.
Page only, no spoken or visible change in the video (shared stage code): eng.gridplanning.loadflow, eng.gridplanning.storage.
Not a film any more: pm.itproject.cutover (item 4 is a lesson text change only; the film source is kept, its page is not shipped).

`tests/fixtures/render-pending.json` is for films that have no video at all (a listed film with a video fails), so these twelve are listed here instead. The render batch re-renders them and then re-shoots the posters (`node films/_kit/render.mjs <id> --poster`).

Item 6: `film: true` of eng.maintenance.condition moved from part `pf` to part `vibration` (the first part asks r0; the film's spoken example is now 10 weeks, not the recall's 8).

## Step 2 done (18 Dec): rendered

All 24 videos rendered, listen guards pass (WER 1.2 to 9.3 percent, longest in-sentence pause 0.40 s). Branch `film-render`, commit 41f127f: manifest entries (duration, bytes, scene starts), VTTs, two posters. **Held, not merged**: the manifest's new scene starts belong to the new videos, so it merges right after Merijn's R2 upload (step 3). The files went to Merijn as `film-round-18dec.zip` with `upload.sh` (run it from the unzipped folder after `npx wrangler login`).

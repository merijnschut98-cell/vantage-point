# Review: "Wereld nu", the mechanism (23 December 2026)

Branch `world-now`, from f192e8cd5. Verdict: **good to merge while the subject is hidden**, after the fixes below. The facts of the week 52 draft were checked elsewhere (branch `world-now-pack`, `world-now-2026-w52-review.md`) and were not checked again.

## High, fixed

1. **A pack is a program file.** An agent writes it from web pages and the app runs it; the validator imported it (ran it) before looking. `packSourceProblems` now reads the text first: notes and one `export default` of strings, numbers, true and false. No code, import, template or computed key. Files that fail are never imported by the validator.
2. **A wrong item could not be withdrawn at once.** A pack of eight would fail on "7 items". Now `withdrawn: [{ id, on, what }]`.
3. **A withdrawn or corrected item stayed on the phone.** Cache first, and the module stays in memory as long as the app is open. Now: network first for `world/now/` (3 s, then the kept copy; a 404 leaves the cache), and a new address every hour. Tried in a real browser with a real worker: gone within the hour in an open app, at once after a reload, and still gone offline afterwards. A phone that is offline keeps it until it is online or the item expires; that cannot be avoided.
4. **Views read as quotes** ("Wij stoppen ..."). Now third person with the holder in the sentence, heading "Zo zien zij het, in onze woorden", and the validator refuses wij/ik/ons and we/I/our outside quotation marks. The fourteen views of the draft are adapted, wording only.

## Medium, fixed

5. Expired pack in the index: a warning, tested on the last day and the day after. The app hides it.
6. A corrected item he had already read said nothing. Now `corrected: { on, what }`: in the list and on the card. A withdrawn item he read is told in the list.
7. An older pack opened beside a newer one said "er is nog geen nieuwer pack". Now "Er is een nieuwer pack".
8. Asked for item 3 of a pack that could not load, the screen opened item 3 of another pack. Now that pack's list.
9. One badly formed item (no source, no question, no views) left an empty screen. Now it is left out.
10. Refused by the validator: control, zero-width and direction characters, letters of other alphabets (a Cyrillic O in "NOS"), stacked accents, words over 40 characters, web addresses in the text, source names over 60 characters, unknown fields (`runing`).
11. "Snap ik niet" on a news item came out of the queue script as "block no longer exists". Now "Check news item", with its title.
12. Manual: where a pack goes while the subject is hidden, sources in a war, a government as a party, expiry of running events, who checks a change made in the last look, corrections and withdrawals, `scripts/checknow.mjs` for a pack that is not live.

## Low, fixed

13. A phone clock that runs behind said "vandaag verschenen". 14. An unread old pack was called "nieuw". 15. "Eigen verklaring" followed the pack's tier, now the list of sites. 16. The home card pushed the next step down when it loaded. 17. The swipe hint lay over the text at 130 percent (shared deck: it now has the card's background). 18. A pack file that is not in the index is reported.

## Judged, no change

- **HTML and links:** every string goes in as a text node; no `trustedSvg` or `innerHTML`; links only from `nowSite` (https, no user, no port, listed site), `noopener noreferrer`. Content policy untouched. The screen is safe even with a pack the validator would refuse, except for code in the file, hence finding 1.
- **The list of sites** is reasonable. Attention: Kyiv Independent (a country at war), Al Jazeera, France 24 and LCP (paid by a state), PBS (often AP), accountant.nl (professional body). Now in the manual, because a validator cannot see it.
- **Precaching** is right: about 50 KB a pack, at most six, and needed offline. But every push makes each phone fetch the whole shell again (983 files, 77 MB on disk): a weekly pack means at least one extra time a week. Not new and not caused here; worth its own task.
- **Storage:** a test reads two whole packs and finds next lesson, resume, level, standing, medals, titles, badges, look-backs, tests and reviews unchanged. Only XP and the streak move, as designed. Older clients keep the records. About 21 to 25 KB a year, never pruned: acceptable for years.
- Someone who reads only packs still counts as "never worked" on the start screen, and pack days do not count for the "came back" badge.

## Before the subject opens

1. A pack in the index only when `SUBJECT_BAR` holds `world`; until then it is a draft.
2. The week 52 draft is **not** ready to publish as it is: it has running events, so it needs the last look within the hour, and somebody must read the reworded views against their sources.
3. Merijn has seen the bar with five tabs (D8) and the screen, and approves the weekly session (D4).

## Not checked

The facts and the source pages of the draft; a real phone; TalkBack; Safari; how long GitHub Pages keeps an old file (about ten minutes is assumed).

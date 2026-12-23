# A shared phone: two people, two accounts

Date: 22 Dec 2026. Fixes I3, M1, M2 and "T2 Minor 1" of `.superpowers/sdd/2026-12-21-security-hardening/final-review.md`. Built on branch `security-leave` (Task 13, `edd1169`). Plan: `docs/superpowers/plans/2026-12-22-shared-device.md`. No database change. Reviewed and approved on 22 Dec with changes, which are in this text; the two rulings are in part 11. It ships in a push of its own, after Push D has been checked on a phone.

Merijn is away and asked us to choose. What was decided before this design: the device remembers whose progress it holds, it asks before the first sync with another account, the safe choice starts with only the new account's progress, and the first person's progress is never lost.

## 1. The rule

**A pull or a push happens only when the session's address is the owner of the progress on the device.** Only a sign-in with no other owner, or an answer to the question, gives the progress to an account. The button "that progress is not mine" (part 4) only makes the owner unknown. A restored backup brings its own owner, and erasing leaves none.

- The owner is a new device-only setting, `settings.syncOwner`: an address, `''` (nobody has signed in here), or `'?'` (there may be progress, nobody knows whose). Any other text that is not an address counts as `'?'`. A session without an address is signed out and changes nothing. Settings never sync.
- The cloud layer already refuses a session for another address than the confirmed one. It now compares with `syncOwner` instead of `syncEmail`, and takes the owner at the moment of the call.
- A sync that is under way when the owner changes stops, before it merges and before it counts as stored.
- An open question needs no stored flag. Sync is switched on while the owner is still A and the session is B's, so every sync is refused, and that refusal is what asks. After a reload the first sync is refused again and asks again.

## 2. The local copy of the first person

**Choice: the copy goes as soon as it is certain that the person's own cloud row holds it. Until then a copy stays, out of sight, and goes back to that person at their next sign-in here.**

*Certain* means: the last successful write put exactly this progress in the owner's row. After each such write the device stores a fingerprint (`settings.syncPrint`). If the fingerprint of today's progress is the same, everything is in the cloud. Fields that change with the date alone (daily quests, streak, freezes) do not count.

| Option | Why (not) |
|---|---|
| Always keep a copy | Transcripts and work events stay on a phone that someone else now uses, for no gain when the cloud has them |
| Always remove | Loses what was done offline or after signing out |
| **Remove when certain, else keep** | Nothing is lost, and in the normal case nothing stays behind |

- To make "certain" the normal case, "Turn off sync" first syncs once more (at most 5 seconds).
- Doubt always means keep. The cost of a wrong "not certain" is an extra copy, never a loss.
- Size: the largest row we know of is 65 kB and a phone allows about 5 MB, so a few copies fit. If a copy cannot be stored, the switch does not happen and the app says so.
- A copy holds only what would have synced: no API key, settings or work context.
- **Known limit:** a kept copy is hidden, not encrypted. Someone who can inspect the browser's storage can read it. That was already true of everything on the phone. The text on the card says that the copy is not protected, also when nobody knows whose it is.
- **Known limit:** restoring a backup file that names A as its owner brings A's kept copy back onto the screen of this phone. It asks first and never reaches the account of B.
- **Known limit:** versions from before Push D can overwrite a row without looking. "Stored" can then be outdated. That is why this ships after Push D, in a push of its own.

## 3. What belongs to a person

| On the device | Start with only my progress | Add to my account | Erase everything |
|---|---|---|---|
| Progress: history with transcripts, events, course and card reviews, notes, friend ratings | New account's only; the old copy per part 2 | Stays, goes to the new account | Gone |
| API key, work context, reminder and its plan, other settings | Back to default; language and theme stay | Stay | Same as left |
| Recordings (IndexedDB) | Deleted | Stay | Deleted |
| Reminder text for the service worker (`spraakwater-meta`) | Rewritten, reminder off | Rewritten | Rewritten, reminder off |
| State from before a restored backup, unreadable old states | Deleted | Stay | Deleted |
| Generated test questions and reported questions | Deleted | Stay | Deleted |
| Copies set aside for others (`spraakwater:v1:kept:…`) | Stay | Stay | Deleted, after a warning |
| Login (`sb-…`) | The new person's | The new person's | Signed out and removed |
| Films kept offline, app files, film sound and speed, microphone test | Stay: about the device, not a person | Stay | Stay |

Recordings are not progress in the sense of the promise: they are the last 20 takes, never leave the device and cannot be given back through an account. The transcripts are in the history and are kept. The sheet says that recordings go for good before anyone chooses. The owner hears it earlier: once sync is off, the card says that the progress is still on the device, and what is deleted for good when someone else signs in and starts fresh. When that person adds the progress to their own account instead, recordings, settings and the key stay. A test fails when someone adds a stored key without giving it a place in this table.

- **Known limit:** someone who never signed in, or whose progress has an unknown owner, is not told beforehand that recordings go: there is no name to put in the line. The person who starts fresh is told what is deleted.
- **Open:** recordings without progress, see part 9.

After a switch or an erase the page loads again. That clears whatever screens still held in memory.

## 4. Every way in

| Situation | What happens |
|---|---|
| First sign-in ever (owner `''`) | No question: the progress goes to that account. If there is progress, the code card says so, with the button "that progress is not mine". That button makes the owner unknown, so the question follows after the code |
| The same person again | No question. A copy that was set aside comes back |
| Another person, with progress | The question |
| Another person, no progress | No question. Starts clean, so the first person's key and settings go too. With an unknown owner the settings stay: most often it is the same person |
| From before this fix, sync on | Owner is `syncEmail` |
| From before this fix, sync off with an address, or sync on without one | Owner is `'?'`: ask. Until 21 Dec the app stored an address as soon as a mail was asked for, so the address proves nothing, even when it is the one now signing in |
| From before this fix, never an address | Same as a first sign-in |
| Sync off and practising on | The owner stays; what is added is not "stored", so it is kept aside at a switch |
| Erase everything | Clean device, signed out, no owner. The cloud row stays |
| Sign-out without network | Sync goes off at once. The app removes the login from the device itself after the wait, also when the sign-out still hangs. Tried by hand with an expired token: that takes 25 seconds, so the screen waits at most 3 |
| An old session of another account | The same question, or, with no progress, today's "is this you?" |
| Restored backup | Brings its own owner. A backup from someone who never signed in has none and goes to the next person who signs in; restoring it is that person's own choice. When the backup has another owner than the device, or nobody knows whose the progress on the device is, that progress is set aside first (unless it is stored in its account); without room for that copy the restore does not happen, and nothing is overwritten, the state from before an earlier restore included This device's sync switch, address and pending code stay. With sync on, a backup of the same owner is merged with what is on the device; any other backup replaces it, and the card says so |

**What it cannot see:** if A never signed in and B signs in on A's phone, that looks exactly like B's own first sign-in. Asking everyone would make most people answer a question about their own progress, with a "recommended" answer that is wrong for them. A limit on the amount does not help: whoever has much progress is most often its owner. So the code card tells, and offers a way out.

## 5. Closed, reloaded or offline halfway

| Moment | Result |
|---|---|
| Question open, app closed or offline | Nothing was read or written. Asked again at the next start. Without a usable login it is asked once there is a network |
| Cancel or Escape | B is signed out, everything stays A's |
| The switch or the copy cannot be stored | B is signed out, everything stays A's. The app says so |
| After the copy, before the switch | Still A's device; the copy is written over next time, or goes back to A |
| The switch itself | One write of the whole state, with the new owner in it. It happened or it did not |
| After the switch, before the clean-up is done | The new state carries a mark (`settings.leftovers`); the next start finishes the job. Recordings made since then stay |
| Going back to A | The copy is merged in and saved first, then removed |
| A sync or write of A still under way | Refused or ignored (part 1). The database also refuses a row that is not the session's own |
| A second tab with an older state in it | It hears of a change of hands, or looks when it becomes visible, and loads again. It saves nothing from that moment, see below |

The order is always: copy, check the copy, switch, clean up. No order sends one person's data to the other.

**A second tab.** An earlier version of this part promised that such a tab loads again before it saves anything. That did not hold: a page that is told to load again runs on until the new one is there, and a late save wrote the old state back without its owner. The build review of 23 Dec found that A's progress could then go to B without a question. Now:

- Every change of hands (first sign-in, switch, add, a copy taken back, "that progress is not mine", erase, a restored backup) gets a moment (`settings.handed`) that is later than the one before, also when the clock was set back. A tab compares the owner and that moment with what is stored.
- A tab that is going to load again is stale: it stores nothing and draws nothing more. It can still sign out the shared login, when it was in the middle of a sign-in; the other person then signs in again. If the load does not come through, it asks again when it is looked at.
- A tab that sees an older moment in the storage than its own writes its own state back and stays, also during a switch or an erase. The older tab then sees a newer one, and loads again. An event can be old news, so the tab compares with what is stored now. A restored backup has its new moment in the first write, so no tab sees it as older.
- A tab that slept and saved its old state before it heard of a change still gets the newer state with the news. It puts that back itself, and then loads again.
- **Known limit:** what an older tab changed in that last moment is gone. A tab that the phone closes before it hears anything, after it saved its old state, leaves that state behind when the tab that made the change is closed too: nothing notices.

## 6. Texts

| | Nederlands | English |
|---|---|---|
| Title | Op dit apparaat staat voortgang van a@… | This device has progress from a@… |
| Title, unknown | Van wie is de voortgang op dit apparaat? | Whose progress is on this device? |
| Body | Je bent ingelogd als b@…. Er wordt niets verstuurd tot je kiest. Is dat niet jouw adres? Annuleer dan, onderaan. | You are signed in as b@…. Nothing is sent until you choose. Is that not your address? Then cancel, at the bottom. |
| Button 1 | Begin met alleen mijn voortgang | Start with only my progress |
| Under it, all stored | De voortgang van a@… staat al in het eigen account van a@…. Van dit apparaat wordt die verwijderd. | The progress of a@… is already in their own account. It is removed from this device. |
| Under it, not certain | De voortgang van a@… komt niet in jouw account. Een kopie blijft op dit apparaat tot a@… hier weer inlogt, want misschien staat nog niet alles in dat account. | The progress of a@… does not go into your account. A copy stays on this device until a@… signs in here again, because not all of it may be in their account yet. |
| Under it, unknown | Deze voortgang komt niet in jouw account. Een kopie blijft op dit apparaat. Je vindt die in Instellingen, bij Synchroniseren. | This progress does not go into your account. A copy stays on this device. You can find it in Settings, under Sync. |
| And always | Opnames op dit apparaat worden voorgoed gewist. Ook de instellingen en de API-sleutel verdwijnen. | Recordings on this device are deleted for good. The settings and the API key go too. |
| Button 2 | Voeg deze voortgang toe aan mijn account | Add this progress to my account |
| Under it | Alleen als a@… ook van jou is. Alles gaat naar het account van b@…. Je kunt dit niet terugdraaien. | Only if a@… is also you. Everything goes into the account of b@…. You cannot undo this. |
| Under it, unknown | Alleen als deze voortgang van jou is. (verder gelijk) | Only if this progress is yours. (then the same) |
| Button 3 | Annuleren en uitloggen | Cancel and sign out |
| Storage full | Dat lukte niet: dit apparaat kon het niet opslaan. Er is niets veranderd. | That did not work: this device could not store it. Nothing has changed. |
| Settings, a copy with a name | Op dit apparaat staat ook voortgang van a@… die misschien nog niet in dat account staat. De kopie is niet beveiligd. a@… krijgt die terug door hier in te loggen. | This device also holds progress from a@… that may not be in their account yet. The copy is not protected. a@… gets it back by signing in here. |
| Settings, a copy without a name | Op dit apparaat staat ook voortgang waarvan we niet weten van wie die is. De kopie is niet beveiligd. [Dit is van mij: voeg toe] | This device also holds progress, and we do not know whose it is. The copy is not protected. [This is mine: add it] |
| Confirm for that button, with an owner on the device | Deze voortgang gaat naar het account van b@…. Doe dit alleen als jij dat bent en je die zelf hebt gemaakt. Je kunt dit niet terugdraaien. Ben jij dat niet? Log dan eerst in met je eigen adres. | This progress goes into the account of b@…. Only do this if that is you and you did it yourself. You cannot undo this. Is that not you? Then sign in with your own address first. |
| Confirm for that button, without an owner | Deze voortgang bij die van jou voegen? Doe dit alleen als je die zelf hebt gemaakt. Je kunt dit niet terugdraaien. | Add this progress to yours? Only do this if you did it yourself. You cannot undo this. |
| Code card, progress without an owner | Op dit apparaat staat al voortgang. Als je inlogt, gaat die naar jouw account. [Die voortgang is niet van mij] | There is already progress on this device. When you sign in, it goes into your account. [That progress is not mine] |
| After that button | Na het inloggen vragen we wat er met die voortgang moet gebeuren. | After you sign in, we ask what to do with that progress. |
| Sync off, the owner's progress still here | De voortgang van a@… staat nog op dit apparaat. Logt iemand anders hier in en begint die opnieuw, dan worden opnames, instellingen en de API-sleutel voorgoed gewist. Alles hier wissen kan bij Gegevens. | The progress of a@… is still on this device. If someone else signs in here and starts fresh, recordings, settings and the API key are deleted for good. You can erase everything here under Data. |
| Erase, the button | Alles op dit apparaat wissen | Delete everything on this device |
| Erase, the question | Alles op dit apparaat wissen? Voortgang, opnames, instellingen en de API-sleutel verdwijnen en je wordt uitgelogd. Dit kan niet ongedaan worden. Wat in een account staat, blijft daar. (Let op: een deel van de voortgang staat misschien nog niet in een account. Dat ben je dan kwijt.) (Ook de bewaarde voortgang van a@… verdwijnt. Dit is misschien de enige kopie.) | Delete everything on this device? Progress, recordings, settings and the API key go, and you are signed out. This cannot be undone. What is in an account stays there. (Careful: some of the progress may not be in an account yet. That will be lost.) (The kept progress of a@… goes too. This may be the only copy.) |
| Sync help, only with progress without an owner | De voortgang op dit apparaat gaat dan naar jouw account. | The progress on this device then goes into your account. |

**When a finger can choose.** On a small screen the sheet ends in a strip with an arrow. A tap on it scrolls on and never chooses; it lies at the lower edge at every scroll position. A tap on a button counts only when it begins at least 0.4 s after the sheet appeared and after the last scroll, so neither the tap that opened the question nor the tap that stops a scroll chooses. Keys are not held back. The arrow is not read aloud where the browser can leave it out.

Button 1 is the main button when the owner is known. When it is unknown neither choice stands out, because the progress is often the person's own. The focus starts on Cancel.

After "add", an unsaved part of A's progress is also set aside for A. If B chose wrongly, A still gets everything back.

## 7. A device that was already mixed

It cannot be taken apart. Entries carry no name, and a merge removes nothing, so the mix is in the cloud row and on every device of that account. The app makes no attempt and says nothing about it on screen. From this version on the device belongs to the account that synced last, and nothing more is mixed in. Erasing the device does not help: the mix comes back from the cloud. If we learn of a mixed account, someone has to look at that row by hand, together with that person.

## 8. Small fixes on the way

- **M1.** `signOut` looks whether the session is gone and says so if not. A test runs the real client without a network.
- **M2.** Erase signs out, stops a running sync from bringing the old row back, and removes the login from the device even without a network.
- **T2 Minor 1.** "Cancel" turns sync off before it signs out, and with sync off nothing asks.

## 9. Not in this design

- No encryption of kept copies, no list of accounts, no switching without a code.
- No new file in `src/`: a phone whose update was cut short lacks new modules (I1 of the final review). The logic goes into `src/core/syncer.js`. A new `app.js` beside an old `syncer.js` is still possible for a few seconds in the first visit; the next open with a connection repairs it.
- **Open: recordings without progress.** Every recording is saved together with its round, so normally there is progress too. Two rare ways leave recordings alone: the button "Reset all progress" of the versions before this one, and restoring a backup without progress. Then another person who signs in gets no question, and with a known owner the recordings go without a word. The line and the question do not cover this yet: both speak of progress, and what they say about a copy would be untrue, so it needs texts of its own.
- An older version of the app ignores the new settings. After a rollback the old problem is back; nothing breaks, and a later update asks again.

## 10. Checked while designing

A working version was made in a scratch copy of `security-leave`, with all five tasks of the plan: 2414 unit tests pass, and the sign-in run in Chromium passes, with sections for the switch in both directions, a reload with the question open, a second tab during a switch, a second tab during a first sign-in (also one that heard nothing) and erase. One unit test closes the app at every single write of the switch. Before the review, removing any of fifteen guards from the code one at a time made a test fail; the review found one more guard without a test, and that test is now in Task 5. Not checked: Safari, a real phone, the live service. The code in the plan is that version.

## 11. Rulings after the review

- **No question at a first sign-in, and no threshold.** Someone with much progress is most often the honest first sign-in, so a threshold asks exactly the wrong people, and the recommended answer would take their own progress away. But a mix cannot be undone, so the app does not stay silent: the code card says that the progress goes along and offers "Die voortgang is niet van mij". It costs the honest person nothing and gives the other one a safe way.
- **Recordings are deleted at a switch.** A voice is the most personal thing on the phone, it cannot be given back through an account, and the transcripts are kept, so "nobody loses progress" still holds. The condition is that people are told beforehand that this is for good: the line after turning sync off and the question sheet both say so. Someone who never signed in cannot be told; that is a known limit (part 3).
- **The line promises exactly what the code does.** Recordings, settings and the key go only when the other person starts fresh. One more short sentence tells the person who leaves how to leave nothing behind, by the name of the group in Settings.
- **The help text says that progress goes along only when that is true:** when it belongs to nobody yet.
- **Every text about a kept copy says that it is not protected.**

## 12. Check on the phone

Steps 1 to 5, by Merijn on his iPhone (text of the second re-review, 23 Dec):

Use one tab, or the app on your home screen, whichever you normally use: they do not share progress. First: Settings, "Exporteer mijn data". Only keep that file; do not restore it while sync is on. You need a second address of your own that can receive a code.

1. Open the app after the update. No question; Settings says that sync is on for your address.
2. Turn sync off. The card says that your progress is still on this device.
3. Sign in with the second address. The question names your first address and has three choices. **Do not tap the first two:** "Begin met alleen mijn voortgang" deletes recordings, settings and the API key, and "Voeg deze voortgang toe" cannot be undone.
   - Is there a strip with an arrow at the lower edge? Tap it once. The sheet scrolls on and nothing is chosen. No strip? Turn the phone on its side; if the app does not turn, skip this.
   - Look at the strip: it stays at the lower edge while you scroll, no button shows through it, and it is gone at the end. The home bar may cover part of the arrow, and the sheet may jump a little at the end. Both are known.
   - "Annuleren en uitloggen" is fully visible at the end.
4. Swipe the app away and open it again. The same question is there.
5. Flick the sheet and tap "Annuleren en uitloggen" at once: nothing should happen. Wait a second and tap it again: now it answers. If it never answers, stop and tell us; nothing has been changed. Your progress is still there. Then sign in with your own address: no question comes, and sync is on.

Optional, with VoiceOver on: repeat step 3, go to "Annuleren en uitloggen" and double-tap. It must answer.

Steps 6 and 7 delete the recordings, settings and API key, so they are done in a browser:

6. Turn sync off, sign in with the second address and choose "Begin met alleen mijn voortgang". The app starts empty.
7. Turn sync off, sign in with your own address and choose "Begin met alleen mijn voortgang". The progress is back.

**Result of steps 6 and 7** (23 Dec, Chromium at 390 x 844 and 320 x 568, Dutch, touch, made-up data, the stand-in service of `e2e/account.mjs`; no contact with the live service):

- Step 6: the question named the first address and said that it is already in its own account. After the choice the app showed the welcome screen with 0 XP, no rounds, no events, no API key, no work context and no recording; the language stayed Dutch; no copy was kept, because everything was stored. The row of the second account held nothing of the first.
- Step 7: a question came again, naming the second address, although that account holds nothing. After the choice the 120 XP, the round and the event were back, from the account. The API key, the work context and the recording did not come back: they never leave the device.
- No page error and no request outside the local server.

**Seen in step 7, solved after the second re-review:** after one sync an account without progress differed from a clean state in empty fields (`bests.byDrill`, `badges`, `filmsSeen`), so a question came where part 4 says none should. `hasProgress` now leaves empty lists and objects out; the stored fingerprints (`printOf`) are unchanged.

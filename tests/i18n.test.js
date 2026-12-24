import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STRINGS, translator } from '../src/i18n.js';

test('en and nl have the same keys', () => {
  assert.deepEqual(Object.keys(STRINGS.en).sort(), Object.keys(STRINGS.nl).sort());
  assert.deepEqual(Object.keys(STRINGS.en.coachErr).sort(), Object.keys(STRINGS.nl.coachErr).sort());
});

test('translator handles functions and missing keys', () => {
  const t = translator('nl');
  assert.equal(t('roundOf', 1, 3), 'Ronde 1 van 3');
  assert.equal(t('nope'), 'nope');
});

test('weekly summary says plainly when there were no rounds', () => {
  for (const lang of ['en', 'nl']) {
    const s = STRINGS[lang].weekRounds(0, 0);
    assert.ok(!/<1/.test(s), s);
    assert.ok(!/\b0\b/.test(s), s);
  }
  assert.match(STRINGS.en.weekRounds(3, 0), /<1 minute/);
});

test('flashcard copy exists in nl and en', () => {
  const nl = translator('nl'); const en = translator('en');
  assert.equal(nl('fcCount', 1, 2), 'Vraag 1 van 2');
  assert.equal(en('fcCount', 1, 2), 'Question 1 of 2');
  assert.equal(nl('fcRightTry', 2), 'Goed, in poging 2');
  assert.equal(nl('againHead', 1, 3), 'Herhaling · kaart 1 van 3');
  assert.equal(nl('trailAgainSub', 1), '1 kaart');
  assert.equal(nl('trailAgainSub', 3), '3 kaarten');
  assert.equal(en('xpChip', 2), '+2 XP');
  for (const k of ['fcWrong', 'fcWrongLive', 'fcWrongCheck', 'fcRight', 'fcWhy', 'fcComesBack', 'fcAnswer', 'fcTurn', 'fcYouWrote', 'fcModel', 'fcGuessLabel', 'fcGuessLine', 'fcGuessBtn', 'againIntro', 'againIntroPractice', 'againMore', 'againNone', 'trailAgain', 'trailAgainGo']) {
    assert.notEqual(nl(k), k); assert.notEqual(en(k), k);
  }
});

// Counters read right with one of a thing: [key, arguments, English, Dutch].
const ONE = [
  ["voice_fact_phrases", [2, 1], "2 phrases, usually 1 second long", "2 zinsstukken, meestal 1 seconde lang"],
  ["voice_fact_before", [1, 1], "Answer 1: you started after 1 second", "Antwoord 1: je begon na 1 seconde"],
  ["voice_fact_pitch", ["1"], "Your voice moved about 1 semitone", "Je stem bewoog ongeveer 1 halve toon"],
  ["speakPracticeCount", [1], "1 drill", "1 oefening"],
  ["partsDone", [0, 1], "0 of 1 micro lesson done", "0 van 1 microles klaar"],
  ["partsCount", [1], "1 micro lesson", "1 microles"],
  ["caseDossier", [1], "Dossier: 1 answer", "Dossier: 1 antwoord"],
  ["tourDrills", [1], "1 speaking drill", "1 spreekoefening"],
  ["streakReset", [1], "Your streak reset; that happens. You’ve practised 1 day in total, and that number never resets.", "Je reeks is opnieuw begonnen; dat gebeurt. Je hebt in totaal 1 dag geoefend, en dat getal gaat nooit terug."],
  ["pb_cleanRun", [1], "Longest clean run: 1 word without a filler", "Langste schone reeks: 1 woord zonder stopwoord"],
  ["hintCount", [1], "1 of the options is correct", "1 van de opties is juist"],
  ["courseDaysLabel", [1], "1 session in the last 14 days", "1 sessie in de afgelopen 14 dagen"],
  ["weekFillers", [1], "1 filler per minute.", "1 stopwoord per minuut."],
  ["focusRounds", [1], "Build the habit: at least 1 round this week. Consistency beats intensity.", "Bouw de gewoonte: minstens 1 ronde deze week. Regelmaat wint van intensiteit."],
  ["milestonesToast", [1], "1 milestone reached", "1 mijlpaal bereikt"],
  ["badgesUnlockedToast", [1], "1 badge unlocked", "1 badge behaald"],
  ["skillsCoach", [1], "From the coach’s scores on your last coached round.", "Uit de scores van de coach over je laatste ronde met coach."],
  ["calib_harsh", [1, 1], "You rate yourself 1 lower than the coach (last round). You’re harder on yourself than you need to be.", "Je geeft jezelf 1 lager dan de coach (laatste ronde). Je bent strenger voor jezelf dan nodig."],
  ["calib_fair", [1, 1], "Your self-rating is within 1 of the coach (last round). You read yourself well.", "Je eigen cijfer zit binnen 1 van de coach (laatste ronde). Je schat jezelf goed in."],
  ["calib_generous", [1, 1], "You rate yourself 1 higher than the coach (last round). Listen back to a recording before you rate.", "Je geeft jezelf 1 hoger dan de coach (laatste ronde). Luister eerst een opname terug voordat je jezelf beoordeelt."],
  ["lbClearConfirm", [1], "Delete the 1 recording from this device?", "De ene opname van dit apparaat wissen?"],
  ["medalHow_silver", [1], "A perfect quiz on 1 level", "Een foutloze quiz op 1 niveau"],
  ["medalHowSpeak_silver", [1], "1 drill of the group owned", "1 oefening van de groep beheerst"],
  ["dueSkippedNote", [1], "Skipped until tomorrow · 1 waiting", "Overgeslagen tot morgen · 1 wacht"],
  ["dueMoreWait", [1], "1 more waits for tomorrow", "1 wacht tot morgen"],
  ["dueLimitHit", [1], "Enough recall for today · 1 waiting", "Genoeg herhaald voor vandaag · 1 wacht"],
  ["dueSkippedLeft", [1], "1 question skipped. It stays due and comes back in Recall.", "1 vraag overgeslagen. Die blijft openstaan en komt terug bij Ophalen."],
  ["deckNext", [2, 1], "Micro lesson 2 · 1 min left", "Microles 2 · nog 1 minuut"],
  ["mapPlaceProgress", [0, 1], "0 of 1 level passed", "0 van 1 niveau gehaald"],
  ["moduleLessons", [0, 1], "0/1 lesson", "0/1 les"],
  ["moduleLevels", [0, 1], "0/1 level", "0/1 niveau"],
  ["standLine", ["A", "B", 0, 1], "You stand at A in B. 0 of 1 lesson walked.", "Je staat op A in B. 0 van 1 les gelopen."],
];

test('a counter of one is singular, in Dutch and English', () => {
  for (const [key, args, en, nl] of ONE) {
    assert.equal(translator('en')(key, ...args), en, key);
    assert.equal(translator('nl')(key, ...args), nl, key);
  }
});

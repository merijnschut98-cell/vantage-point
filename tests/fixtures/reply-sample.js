// A lesson with a Reply voice part, for the browser test (no real Speaking lesson has one yet): the fake
// micro-lesson lesson with an exchange of three lines on its first part.
import { sampleLesson } from './micro-sample.js';

export const REPLY_LINES = {
  nl: ['Kun je die rapportage vandaag nog even afmaken? De klant zit erop te wachten en ik heb hem al toegezegd dat hij komt.', 'Ik snap het, maar het moet echt vandaag.', 'Wat stel jij dan voor?'],
  en: ['Can you finish that report today? The customer is waiting for it and I have already told them it is coming.', 'I see, but it really has to be today.', 'So what do you suggest?'],
};

// About the longest text a reply may keep on screen.
export const REPLY_FACTS = 'Voorjaar: lekken gerepareerd, verbruik omlaag. Sinds de zomer: verbruik omhoog, niemand zoekt nog naar nieuwe lekken. Besluit: een monteur zoekt elke maand een halve dag, vanaf januari.';

export const replyModule = (lang, text = null) => ({
  lessons: [sampleLesson(lang, (l) => {
    l.parts[0].voice = { kind: 'reply', ...(text ? { text } : {}), lines: REPLY_LINES[lang], seconds: 60, measure: ['pauses', 'pace'], check: ['heldLine', 'thenQuiet'], compare: 'none' };
  })],
});

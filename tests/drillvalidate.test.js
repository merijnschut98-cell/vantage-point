// The validator on a part that starts a drill, and "done out loud" in every Speaking lesson.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkParts, checkVoiceModule, validateModule } from '../src/content/courses/validate.js';
import { drillLesson, DRILL_PART, LESSON_ID } from './fixtures/drill-sample.js';
import { SAMPLE_META, sampleLesson } from './fixtures/micro-sample.js';

const META = { ...SAMPLE_META, id: 'speak.sample', subject: 'speak' };
const errsOf = (lesson, lang = 'nl', meta = META) => { const errs = []; checkParts(lesson, meta, lang, errs); return errs.filter((e) => /drill|voice/.test(e)); };
const withPart = (patch, lang = 'nl') => { const l = drillLesson(lang); return { ...l, parts: l.parts.map((p) => (p.id === DRILL_PART ? { ...p, ...patch } : p)) }; };
const voice = { kind: 'free', seconds: 60, measure: ['pauses'], check: ['calmPace'], compare: 'none' };

test('a known drill with a prompt both languages rebuild passes', () => {
  assert.deepEqual(errsOf(drillLesson('nl')), []);
  assert.deepEqual(errsOf(drillLesson('en'), 'en'), []);
});

test('an unknown drill, a prompt that cannot be rebuilt, a wrong pool or a stray field is refused', () => {
  assert.match(errsOf(withPart({ drill: { id: 'boss2', promptId: 'work:w01' } })).join(), /drill id/);
  assert.match(errsOf(withPart({ drill: { id: 'real', promptId: 'work:zz9' } })).join(), /cannot be rebuilt in en, nl/);
  assert.match(errsOf(withPart({ drill: { id: 'real', promptId: 'topic:t01' } })).join(), /cannot be rebuilt/);
  assert.match(errsOf(withPart({ drill: { id: 'real' } })).join(), /cannot be rebuilt/);
  assert.match(errsOf(withPart({ drill: 'real' })).join(), /drill must be an object/);
  assert.match(errsOf(withPart({ drill: { id: 'real', promptId: 'work:w01', note: 'x' } })).join(), /unknown drill field note/);
});

test('frameKnown is true, only on the frame drill, and the same in nl and en', () => {
  const known = { id: 'frame', promptId: 'frame:f02', frameKnown: true };
  assert.deepEqual(errsOf(withPart({ drill: known })), []);
  for (const v of [false, 1, 'true', null]) assert.match(errsOf(withPart({ drill: { ...known, frameKnown: v } })).join(), /frameKnown is true/);
  assert.match(errsOf(withPart({ drill: { id: 'real', promptId: 'work:w01', frameKnown: true } })).join(), /only on the frame drill/);
  const file = (drill) => ({ lessons: [drillLesson('nl', drill)] });
  assert.match(checkVoiceModule(file(known), file({ id: 'frame', promptId: 'frame:f02' }), META).join(), /differ between en and nl/);
});

test('a part has a voice or a drill, not both, and a drill is not on a film part', () => {
  assert.match(errsOf(withPart({ voice })).join(), /a voice or a drill, not both/);
  assert.match(errsOf(withPart({ film: true })).join(), /film part cannot start a drill/);
});

test('a drill may sit in a lesson shown as a reel', () => {
  assert.deepEqual(errsOf(drillLesson('nl'), 'nl', { ...META, id: 'eng.gridbasics' }), []);
});

test('every Speaking lesson has a part done out loud, and en and nl agree which', () => {
  const file = (l) => ({ lessons: [l] });
  assert.deepEqual(checkVoiceModule(file(drillLesson('en')), file(drillLesson('nl')), META), []);
  const none = checkVoiceModule(file(sampleLesson('en')), file(sampleLesson('nl')), META);
  assert.equal(none.filter((e) => /done out loud/.test(e)).length, 2);
  assert.deepEqual(checkVoiceModule(file(sampleLesson('en')), file(sampleLesson('nl')), SAMPLE_META), [], 'other subjects need none');
  const differ = checkVoiceModule(file(drillLesson('en', { id: 'real', promptId: 'work:w02' })), file(drillLesson('nl')), META);
  assert.match(differ.join(), /differ between en and nl/);
  const unsplit = { id: LESSON_ID };
  assert.match(checkVoiceModule(file(unsplit), file(unsplit), META).join(), /done out loud/);
  assert.match(validateModule(file(sampleLesson('en')), file(sampleLesson('nl')), META).join(), /done out loud/, 'the module check runs it');
});

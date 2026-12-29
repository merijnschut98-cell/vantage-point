// A lesson that has just taught a structure starts its round without the step where he picks one (drill.frameKnown).
// The same drill from anywhere else keeps that step from level 3 on.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import nl from '../src/content/prompts.nl.js';
import en from '../src/content/prompts.en.js';
import { drillPrompt, lessonDrill } from '../src/core/lessondrill.js';
import { challengePrompt, challengeLink, parseChallenge } from '../src/core/share.js';

installFakeDom();
Object.getPrototypeOf(document.createElement('div').constructor.prototype).scrollIntoView = () => {};
document.createElementNS = () => { const el = document.createElement('div'); el.querySelector = () => document.createElement('div'); return el; };
const { renderRound } = await import('../src/ui/round.js');
const { drillCard } = await import('../src/ui/drillround.js');

const t = translator('nl');
const tick = (ms = 5) => new Promise((r) => setTimeout(r, ms));
const KNOWN = { id: 'frame', promptId: 'frame:f02', frameKnown: true };
const PLAIN = { id: 'frame', promptId: 'frame:f02' };

async function round(prompt, level) {
  const base = defaultState();
  const app = { t, lang: 'nl', content: nl, session: null, lessonRound: null, state: { ...base, drillLevels: { ...base.drillLevels, frame: level }, settings: { ...base.settings, mode: 'type' } }, setState(s) { this.state = s; }, updateSettings() {}, go() {} };
  const root = document.createElement('div');
  const leave = renderRound(app, { prompt, modifier: null }, root);
  const intro = root.textContent;
  [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === t('start')).click();
  await tick();
  const out = { intro, picks: root.querySelectorAll('.frame-pick button').length, text: root.textContent };
  leave();
  return out;
}

test('from the lesson: the structure and its steps are there at once, on every level', async () => {
  for (const level of [1, 3, 5]) {
    const r = await round(drillPrompt(KNOWN, nl), level);
    assert.equal(r.picks, 0, `level ${level}`);
    assert.ok(r.text.includes(t('frameName_star')) && r.text.includes(t('frameSteps_star')[0]), `level ${level}`);
    assert.ok(r.intro.includes(t('how_frameKnown')));
    assert.ok(!r.intro.includes(t('how_frame')), 'the intro does not promise a choice');
  }
});

test('outside the lesson, and in a lesson without the field, he picks from level 3 on as before', async () => {
  for (const prompt of [drillPrompt(PLAIN, nl), challengePrompt({ drill: 'frame', promptId: 'frame:f02' }, nl)]) {
    assert.equal((await round(prompt, 1)).picks, 0);
    const r = await round(prompt, 3);
    assert.equal(r.picks, 3);
    assert.ok(!r.text.includes(t('frameName_star') + '1.'));
    assert.ok(r.intro.includes(t('how_frame')));
  }
});

test('the field only marks the frame drill, stays with the lesson’s own "Say it", and never travels in a shared link', () => {
  for (const c of [nl, en]) assert.equal(drillPrompt(KNOWN, c).extra.frameKnown, true);
  assert.equal(drillPrompt({ id: 'real', promptId: 'work:w01', frameKnown: true }, nl).extra.frameKnown, undefined);
  assert.equal(drillPrompt({ ...PLAIN, frameKnown: 'yes' }, nl).extra.frameKnown, undefined);
  assert.equal(lessonDrill({ id: 'x', parts: [{ id: 'say', drill: KNOWN }] }, nl).prompt.extra.frameKnown, true);
  const link = challengeLink(drillPrompt(KNOWN, nl), 'nl', 'https://example.org/');
  assert.equal(challengePrompt(parseChallenge(new URL(link).search), nl).extra.frameKnown, undefined);
});

test('the lesson card says what to do without the line about choosing', () => {
  const text = (drill) => drillCard({ t, content: nl }, { drill, ready: false, onStart() {}, onSaid() {} }).textContent;
  assert.ok(text(KNOWN).includes(t('how_frameKnown')) && !text(KNOWN).includes(t('how_frame')));
  assert.ok(text(PLAIN).includes(t('how_frame')));
});

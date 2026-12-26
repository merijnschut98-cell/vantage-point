// scripts/giveaway.mjs lists lesson questions that may give their own answer away.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { giveaway, render, find } from '../scripts/giveaway.mjs';

const mc = (q, options, answer, extra = {}) => ({ q, options, answer, why: 'x', ...extra });
const signs = (q) => giveaway(q).map((s) => s.sign);

test('a word of the question in the right option alone is a sign, also in another form', () => {
  const options = ['De wettelijke keuring', 'De slijtagecheck', 'De jaarlijkse wissel', 'De vaste ronde'];
  assert.deepEqual(giveaway(mc('Welke keuringen blijven staan?', options, options[0])), [{ sign: 'word', word: 'keuring' }]);
  assert.deepEqual(giveaway(mc('Welke keuringen blijven staan?', [...options.slice(0, 3), 'De keuring door de klant'], options[0])), [], 'a wrong option has it too');
  assert.deepEqual(giveaway(mc('Welke keuringen blijven staan?', options, options[1])), [], 'only a wrong option has it');
});

test('short words and stop words are no sign', () => {
  const options = ['Omdat hij staat', 'Een andere olie erin', 'Een nieuwe klep', 'Een lange slang'];
  assert.deepEqual(giveaway(mc('Waarom lekt de pers, en omdat wat staat er olie?', options, options[0])), []);
});

test('a clearly longest right option is a sign', () => {
  const options = ['Vraag de operator wat hij vanochtend aan de machine deed', 'Bel de leverancier', 'Vervang het lager', 'Stop de lijn'];
  assert.deepEqual(signs(mc('Wat eerst?', options, options[0])), ['length']);
  assert.deepEqual(signs(mc('Wat eerst?', options, options[1])), []);
});

test('best counts as a choice; other kinds do not', () => {
  const options = ['De keuring', 'De check', 'De wissel', 'De ronde'];
  assert.deepEqual(signs(mc('Welke keuring?', options, options[0], { kind: 'best', close: options[1] })), ['word']);
  assert.deepEqual(giveaway({ kind: 'all', q: 'Welke keuring?', options, answers: [options[0]] }), []);
  assert.deepEqual(giveaway({ q: 'Hoeveel?', number: 3 }), []);
});

test('the printed question does not show which option is right', () => {
  const options = ['De keuring', 'De check', 'De wissel', 'De ronde'];
  const text = (answer) => render({ id: 'a.b.c#r0', q: mc('Welke keuring?', options, answer) });
  assert.equal(text(options[0]), text(options[2]));
});

test('it finds questions in an open module, with their level', async () => {
  const list = await find({ names: ['pm.run'] });
  assert.ok(list.every((x) => x.module === 'pm.run' && x.level >= 1 && x.signs.length));
});

test('a mistyped module is an error, not an empty list', async () => {
  await assert.rejects(find({ names: ['pm.rum'] }), /no module or subject pm\.rum/);
});

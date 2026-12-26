// Everything the app stores on a device has a rule for when the phone changes hands (design 2026-12-22, part 3).
// A new key fails here until someone decides: a person's (removeLeftovers clears it) or the device's (it stays).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { removeLeftovers } from '../src/core/syncer.js';

const PERSON = ['spraakwater:v1:backup', 'spraakwater:corrupt:1', 'vp:testgen:v1', 'vp:testgen:flags:v1', 'vp-flame-grew', 'vp:test:kept'];
const ONLY_ERASE = ['spraakwater:v1:kept:a@example.com', 'sb-x-auth-token'];
const DEVICE = ['vp:filmMuted', 'vp:filmSpeed', 'spraakwater:micTrack'];
const STATE = ['spraakwater:v1']; // replaced as a whole
// Caches, IndexedDB, frame messages, the message to the service worker and the tab's own reload count (sessionStorage).
const OTHER = ['spraakwater-meta', 'vantage-recordings', 'vantage-films', 'vp-figure', 'vp-film', 'vp-activate', 'vp-rescue'];

test('no stored key without a rule', () => {
  const src = new URL('../src/', import.meta.url);
  const files = ['app.js', ...['core', 'ui'].flatMap((d) => readdirSync(new URL(`${d}/`, src)).filter((f) => f.endsWith('.js')).map((f) => `${d}/${f}`))];
  const known = new Set([...PERSON, ...DEVICE, ...STATE, ...OTHER, 'spraakwater:corrupt:', 'vp:testgen:']);
  const found = new Set();
  for (const f of files) for (const m of readFileSync(new URL(f, src), 'utf8').matchAll(/['`]((?:vp[:-]|spraakwater[:-]|vantage-(?!point))[A-Za-z0-9:-]*)/g)) found.add(m[1]);
  assert.deepEqual([...found].filter((k) => !known.has(k)), []);
});

test('a switch clears what is a person\'s, erase everything also the copies and the login, neither the device\'s', () => {
  for (const all of [false, true]) {
    const m = new Map([...PERSON, ...ONLY_ERASE, ...DEVICE, ...STATE].map((k) => [k, 'x']));
    removeLeftovers({ get length() { return m.size; }, key: (i) => [...m.keys()][i], removeItem: (k) => { m.delete(k); } }, all);
    assert.deepEqual([...m.keys()], [...(all ? [] : ONLY_ERASE), ...DEVICE, ...STATE]);
  }
});

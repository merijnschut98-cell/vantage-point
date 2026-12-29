// 17 Nov (Merijn: "rustiger startscherm"), design B of 23 Dec: the start screen has one card with one button,
// and a subject is one tap on its picture: no separate "Open <subject>" line, no reason lines.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const src = fs.readFileSync('src/ui/home.js', 'utf8');
const part = (from, to) => src.slice(src.indexOf(from), src.indexOf(to));

test('a subject on the start screen is a picture and one word, without an open link or a reason', () => {
  const tiles = part('function subjectTiles(', 'function tourEntry(');
  assert.doesNotMatch(tiles, /start-open|start-why|courseWhy|todayWhy/);
  assert.match(tiles, /subject_\$\{id\}/, 'the tile reads its subject name');
});

test('the start screen holds nothing about recall rounds, My real week or the level', () => {
  const screen = part('function renderStart(', '// Inside a subject:');
  assert.doesNotMatch(screen, /'due'|dueFor|realweek|rw\w+Entry|levelFromXp|startOr/);
});

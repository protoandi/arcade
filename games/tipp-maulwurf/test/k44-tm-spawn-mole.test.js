// k44-tm-spawn-mole.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k44-tm-spawn-mole.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnMole } from '../src/moles.js';
import { levelParams } from '../src/level.js';
test('Neuer Maulwurf im freien Loch mit Wort und Zeit', () => {
  const p = levelParams(1, 1);
  const m = spawnMole([], () => 0, p);
  assert.equal(m.length, 1); assert.equal(m[0].hole, 0); assert.equal(m[0].typed, '');
  assert.ok(m[0].word.length >= 3 && m[0].word.length <= 5);
  assert.equal(m[0].time, 1 + m[0].word.length * 0.93); assert.equal(m[0].left, m[0].time);
});
test('Belegtes Loch wird übersprungen, Höchstzahl gilt', () => {
  const p = levelParams(4, 1);
  const m = spawnMole([{ hole: 0, word: 'garten', typed: '', time: 5, left: 5 }], () => 0, p);
  assert.equal(m.length, 2); assert.equal(m[1].hole, 1); assert.notEqual(m[1].word[0], 'g');
  assert.equal(spawnMole(m, () => 0, p), m);
});

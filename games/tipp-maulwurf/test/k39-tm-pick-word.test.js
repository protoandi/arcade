// k39-tm-pick-word.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k39-tm-pick-word.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickWord, wordsBetween } from '../src/words.js';
test('Zufall wählt aus der Liste', () => {
  assert.equal(pickWord(() => 0, 3, 3, []), wordsBetween(3, 3)[0]);
  assert.equal(pickWord(() => 0.999, 3, 3, []), wordsBetween(3, 3).at(-1));
});
test('Kein Anfangsbuchstabe doppelt', () => {
  for (let i = 0; i < 20; i++) assert.notEqual(pickWord(() => i / 20, 3, 5, ['arm', 'bus'])[0], 'a');
  assert.equal(pickWord(() => 0, 3, 3, ['arm'])[0], 'b');
});

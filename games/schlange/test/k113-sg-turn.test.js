// k113-sg-turn.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/schlange/test/k113-sg-turn.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { turn } from '../src/logic.js';
const R = { x: 1, y: 0 }, L = { x: -1, y: 0 }, U = { x: 0, y: -1 }, D = { x: 0, y: 1 };
test('Abbiegen ist erlaubt', () => {
  assert.deepEqual(turn(R, U), U);
  assert.deepEqual(turn(R, D), D);
  assert.deepEqual(turn(U, L), L);
  assert.deepEqual(turn(D, R), R);
});
test('Gleiche Richtung bleibt', () => {
  assert.deepEqual(turn(R, R), R);
});
test('Umkehren auf der Stelle ist verboten', () => {
  assert.deepEqual(turn(R, L), R);
  assert.deepEqual(turn(L, R), L);
  assert.deepEqual(turn(U, D), U);
  assert.deepEqual(turn(D, U), D);
});
test('Ohne Wunsch bleibt die Richtung', () => {
  assert.deepEqual(turn(R, null), R);
});

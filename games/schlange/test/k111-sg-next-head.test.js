// k111-sg-next-head.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/schlange/test/k111-sg-next-head.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nextHead } from '../src/logic.js';
test('Kopf rückt in Richtung vor', () => {
  assert.deepEqual(nextHead({ x: 5, y: 5 }, { x: 1, y: 0 }), { x: 6, y: 5 });
  assert.deepEqual(nextHead({ x: 5, y: 5 }, { x: -1, y: 0 }), { x: 4, y: 5 });
  assert.deepEqual(nextHead({ x: 5, y: 5 }, { x: 0, y: -1 }), { x: 5, y: 4 });
  assert.deepEqual(nextHead({ x: 5, y: 5 }, { x: 0, y: 1 }), { x: 5, y: 6 });
});
test('Eingabe bleibt unverändert', () => {
  const h = { x: 2, y: 3 }; nextHead(h, { x: 1, y: 0 });
  assert.deepEqual(h, { x: 2, y: 3 });
});

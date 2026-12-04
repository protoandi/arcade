// k114-sg-step-interval.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/schlange/test/k114-sg-step-interval.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { stepInterval } from '../src/logic.js';
const nah = (a, b) => Math.abs(a - b) < 1e-9;
test('Tempo steigt mit den Punkten', () => {
  assert.ok(nah(stepInterval(0), 0.18));
  assert.ok(nah(stepInterval(1), 0.17));
  assert.ok(nah(stepInterval(5), 0.13));
  assert.ok(nah(stepInterval(10), 0.08));
});
test('Nie schneller als das Minimum', () => {
  assert.ok(nah(stepInterval(11), 0.07));
  assert.ok(nah(stepInterval(50), 0.07));
});

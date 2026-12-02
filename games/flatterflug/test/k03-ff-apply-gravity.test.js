// k03-ff-apply-gravity.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/flatterflug/test/k03-ff-apply-gravity.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyGravity } from '../src/physics.js';
test('Fallen: erst Geschwindigkeit, dann Höhe', () => {
  const b0 = { y: 100, vy: 0 };
  assert.deepEqual(applyGravity(b0, 0.1), { y: 115, vy: 150 });
  assert.deepEqual(b0, { y: 100, vy: 0 });
  assert.deepEqual(applyGravity({ y: 100, vy: -450 }, 0.1), { y: 70, vy: -300 });
});

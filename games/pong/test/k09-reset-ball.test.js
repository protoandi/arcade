// k09-reset-ball.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k09-reset-ball.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resetBall } from '../src/physics.js';
test('Ball in der Mitte', () => {
  assert.deepEqual(resetBall(1), { x: 395, y: 245, size: 10, vx: 300, vy: 0 });
  assert.deepEqual(resetBall(-1), { x: 395, y: 245, size: 10, vx: -300, vy: 0 });
});

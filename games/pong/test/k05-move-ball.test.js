// k05-move-ball.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k05-move-ball.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { moveBall } from '../src/physics.js';
test('bewegt um v * dt', () => {
  const b = { x: 100, y: 100, size: 10, vx: 300, vy: -200 };
  assert.deepEqual(moveBall(b, 0.5), { x: 250, y: 0, size: 10, vx: 300, vy: -200 });
  assert.equal(b.x, 100);
});

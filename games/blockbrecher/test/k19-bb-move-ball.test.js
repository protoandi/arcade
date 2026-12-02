// k19-bb-move-ball.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k19-bb-move-ball.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { moveBall } from '../src/physics.js';
test('Ball bewegt sich', () => {
  assert.deepEqual(moveBall({ x: 10, y: 20, size: 8, vx: 100, vy: -50 }, 0.1), { x: 20, y: 15, size: 8, vx: 100, vy: -50 });
});

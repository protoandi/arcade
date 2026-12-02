// k23-bb-follow-paddle.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k23-bb-follow-paddle.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { followPaddle } from '../src/physics.js';
test('Ball liegt mittig auf dem Schläger', () => {
  assert.deepEqual(followPaddle({ x: 0, y: 0, size: 8, vx: 5, vy: 5 }, { x: 100, y: 440, w: 90, h: 12 }), { x: 141, y: 432, size: 8, vx: 0, vy: 0 });
});

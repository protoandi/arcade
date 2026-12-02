// k18-bb-move-paddle.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k18-bb-move-paddle.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { movePaddle } from '../src/physics.js';
const p = { x: 100, y: 440, w: 90, h: 12 };
test('Bewegen und Rand', () => {
  assert.deepEqual(movePaddle(p, 1, 0.1), { x: 150, y: 440, w: 90, h: 12 });
  assert.equal(movePaddle(p, -1, 1).x, 0);
  assert.equal(movePaddle(p, 1, 2).x, 550);
  assert.equal(p.x, 100);
});

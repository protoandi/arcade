// k07-hits-paddle.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k07-hits-paddle.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hitsPaddle } from '../src/physics.js';
const p = { x: 20, y: 210, w: 12, h: 80 };
const ball = (x, y) => ({ x, y, size: 10, vx: -300, vy: 0 });
test('Treffer', () => {
  assert.equal(hitsPaddle(ball(25, 240), p), true);
  assert.equal(hitsPaddle(ball(11, 205), p), true);
});
test('daneben', () => {
  assert.equal(hitsPaddle(ball(40, 240), p), false);
  assert.equal(hitsPaddle(ball(25, 300), p), false);
  assert.equal(hitsPaddle(ball(25, 200), p), false);
});

// k04-move-paddle.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k04-move-paddle.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { movePaddle } from '../src/physics.js';
const p = { x: 20, y: 210, w: 12, h: 80 };
test('bewegt nach unten und oben', () => {
  assert.equal(movePaddle(p, 1, 0.1).y, 250);
  assert.equal(movePaddle(p, -1, 0.1).y, 170);
  assert.equal(movePaddle(p, 0, 0.1).y, 210);
});
test('bleibt im Feld', () => {
  assert.equal(movePaddle(p, -1, 10).y, 0);
  assert.equal(movePaddle(p, 1, 10).y, 420);
});
test('ändert das Original nicht, behält x/w/h', () => {
  const n = movePaddle(p, 1, 0.1);
  assert.equal(p.y, 210);
  assert.deepEqual({ x: n.x, w: n.w, h: n.h }, { x: 20, w: 12, h: 80 });
});

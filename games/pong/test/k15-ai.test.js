// k15-ai.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k15-ai.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aiMove } from '../src/ai.js';
const p = { x: 768, y: 210, w: 12, h: 80 };
const ball = (y) => ({ x: 400, y, size: 10, vx: 300, vy: 0 });
test('folgt dem Ball', () => {
  assert.equal(aiMove(p, ball(100)), -1);
  assert.equal(aiMove(p, ball(400)), 1);
  assert.equal(aiMove(p, ball(245)), 0);
  assert.equal(aiMove(p, ball(252)), 0);
});

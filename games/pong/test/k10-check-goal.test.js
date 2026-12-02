// k10-check-goal.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k10-check-goal.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkGoal } from '../src/score.js';
const b = (x) => ({ x, y: 100, size: 10, vx: 0, vy: 0 });
test('Tore', () => {
  assert.equal(checkGoal(b(-11)), 'right');
  assert.equal(checkGoal(b(801)), 'left');
});
test('kein Tor', () => {
  assert.equal(checkGoal(b(-5)), null);
  assert.equal(checkGoal(b(400)), null);
  assert.equal(checkGoal(b(800)), null);
});

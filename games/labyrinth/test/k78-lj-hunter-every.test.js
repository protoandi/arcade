// k78-lj-hunter-every.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k78-lj-hunter-every.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hunterEvery } from '../src/game.js';
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' ≈ ' + b);
test('Tempo je Level', () => {
  near(hunterEvery(1, false), 0.22); near(hunterEvery(2, false), 0.198); near(hunterEvery(1, true), 0.44); near(hunterEvery(30, false), 0.1);
});

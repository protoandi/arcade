// k02-clamp.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k02-clamp.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clamp } from '../src/physics.js';
test('clamp', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-3, 0, 10), 0);
  assert.equal(clamp(42, 0, 10), 10);
  assert.equal(clamp(10, 0, 10), 10);
});

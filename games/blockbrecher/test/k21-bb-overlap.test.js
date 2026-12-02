// k21-bb-overlap.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k21-bb-overlap.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { overlap } from '../src/physics.js';
const r = { x: 100, y: 100, w: 50, h: 20 };
test('Überlappung', () => {
  assert.equal(overlap({ x: 95, y: 95, size: 8 }, r), true);
  assert.equal(overlap({ x: 92, y: 100, size: 8 }, r), false);
  assert.equal(overlap({ x: 120, y: 120, size: 8 }, r), false);
  assert.equal(overlap({ x: 149, y: 119, size: 8 }, r), true);
});

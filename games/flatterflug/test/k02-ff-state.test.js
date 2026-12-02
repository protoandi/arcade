// k02-ff-state.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/flatterflug/test/k02-ff-state.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createState } from '../src/state.js';
test('Anfangszustand', () => {
  assert.deepEqual(createState(), { bird: { y: 288, vy: 0 }, pipes: [], timer: 0, score: 0, started: false, over: false });
  assert.notEqual(createState(), createState());
});

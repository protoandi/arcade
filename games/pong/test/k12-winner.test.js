// k12-winner.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k12-winner.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { winner } from '../src/score.js';
test('Sieger', () => {
  assert.equal(winner({ left: 5, right: 3 }), 'left');
  assert.equal(winner({ left: 2, right: 5 }), 'right');
  assert.equal(winner({ left: 4, right: 4 }), null);
  assert.equal(winner({ left: 2, right: 0 }, 2), 'left');
});

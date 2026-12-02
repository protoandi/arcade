// k08-ff-hits-bounds.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/flatterflug/test/k08-ff-hits-bounds.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hitsBounds } from '../src/physics.js';
test('Decke und Boden', () => {
  assert.equal(hitsBounds({ y: -1, vy: 0 }), true);
  assert.equal(hitsBounds({ y: 577, vy: 0 }), true);
  assert.equal(hitsBounds({ y: 576, vy: 0 }), false);
  assert.equal(hitsBounds({ y: 0, vy: 0 }), false);
});

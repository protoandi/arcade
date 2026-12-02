// k04-ff-flap.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/flatterflug/test/k04-ff-flap.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { flap } from '../src/physics.js';
test('Flügelschlag setzt vy auf FLAP', () => {
  assert.deepEqual(flap({ y: 50, vy: 300 }), { y: 50, vy: -450 });
});

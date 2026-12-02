// k11-ff-press.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/flatterflug/test/k11-ff-press.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { press } from '../src/game.js';
import { createState } from '../src/state.js';
test('Start und Flattern', () => {
  const s = press(createState());
  assert.equal(s.started, true); assert.equal(s.bird.vy, -450);
});
test('Nach Spielende neu', () => {
  assert.deepEqual(press({ ...createState(), started: true, over: true, score: 7 }), createState());
});

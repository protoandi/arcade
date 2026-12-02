// k31-bb-press.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k31-bb-press.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { press } from '../src/game.js';
import { createState } from '../src/state.js';
test('Abschuss, danach ohne Wirkung, nach Spielende neu', () => {
  const s = press(createState());
  assert.equal(s.stuck, false); assert.equal(s.ball.vy, -256);
  assert.equal(press(s), s);
  assert.deepEqual(press({ ...s, over: true, score: 90 }), createState());
});

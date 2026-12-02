// k81-lj-press.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k81-lj-press.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createState, press } from '../src/game.js';
test('Neu, weiter, sonst nichts', () => {
  const s = createState(); assert.equal(press(s), s);
  const w = press({ ...s, won: true, level: 2, score: 900, lives: 2 }); assert.deepEqual([w.level, w.score, w.lives, w.won, w.dots.length], [3, 900, 2, false, 151]);
  const o = press({ ...s, over: true, score: 50 }); assert.deepEqual([o.level, o.score, o.lives], [1, 0, 3]);
});

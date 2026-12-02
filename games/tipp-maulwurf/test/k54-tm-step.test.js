// k54-tm-step.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k54-tm-step.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { step } from '../src/game.js';
const st = (o = {}) => ({ stufe: 1, mode: 'arcade', level: 1, moles: [], target: -1, correct: 0, errors: 0, chars: 0, score: 0, streak: 0, lives: 5, time: 0, spawnIn: 0.5, over: false, ...o });
const mole = (hole, word, typed = '', left = 5) => ({ hole, word, typed, time: 5, left });
test('Nach 0,5 s taucht der erste Maulwurf auf', () => {
  let s = step(st(), 0.3, () => 0); assert.equal(s.moles.length, 0);
  s = step(s, 0.3, () => 0); assert.equal(s.moles.length, 1); assert.equal(s.spawnIn, 0.8); assert.ok(Math.abs(s.time - 0.6) < 1e-9);
});
test('Abgelaufener Maulwurf kostet ein Leben', () => {
  const s = step(st({ moles: [mole(3, 'hut', 'h', 0.05)], target: 3, spawnIn: 5 }), 0.1, () => 0);
  assert.equal(s.moles.length, 0); assert.equal(s.lives, 4); assert.equal(s.target, -1);
});
test('Spielende: unverändert', () => { const o = st({ over: true }); assert.equal(step(o, 0.1, () => 0), o); });

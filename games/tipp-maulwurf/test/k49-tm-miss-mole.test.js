// k49-tm-miss-mole.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k49-tm-miss-mole.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { missMole } from '../src/typing.js';
const st = (o = {}) => ({ stufe: 1, mode: 'arcade', level: 1, moles: [], target: -1, correct: 0, errors: 0, chars: 0, score: 0, streak: 0, lives: 5, time: 0, spawnIn: 0.5, over: false, ...o });
const mole = (hole, word, typed = '', left = 5) => ({ hole, word, typed, time: 5, left });
test('Arcade: Leben weg, Serie aus, Ziel frei', () => {
  const s = missMole(st({ moles: [mole(2, 'hut'), mole(4, 'see')], target: 2, streak: 7 }), 2);
  assert.deepEqual(s.moles.map((m) => m.hole), [4]); assert.equal(s.target, -1);
  assert.equal(s.lives, 4); assert.equal(s.streak, 0); assert.equal(s.over, false);
});
test('Anderes Ziel bleibt, letztes Leben beendet', () => {
  const s = missMole(st({ moles: [mole(2, 'hut'), mole(4, 'see')], target: 4, lives: 1 }), 2);
  assert.equal(s.target, 4); assert.equal(s.over, true);
});
test('Übung: keine Leben verloren', () => { assert.equal(missMole(st({ mode: 'uebung', moles: [mole(2, 'hut')] }), 2).lives, 5); });

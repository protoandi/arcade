// k50-tm-complete-word.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k50-tm-complete-word.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { completeWord } from '../src/typing.js';
const st = (o = {}) => ({ stufe: 1, mode: 'arcade', level: 1, moles: [], target: -1, correct: 0, errors: 0, chars: 0, score: 0, streak: 0, lives: 5, time: 0, spawnIn: 0.5, over: false, ...o });
const mole = (hole, word, typed = '', left = 5) => ({ hole, word, typed, time: 5, left });
test('Fertiges Wort: Punkte, Serie, Zähler', () => {
  const s = completeWord(st({ moles: [mole(2, 'hut', 'hut'), mole(4, 'see')], target: 2, streak: 1 }), 2);
  assert.deepEqual(s.moles.map((m) => m.hole), [4]); assert.equal(s.target, -1);
  assert.equal(s.score, 3); assert.equal(s.streak, 2); assert.equal(s.correct, 1); assert.equal(s.level, 1);
});
test('Zehntes Wort: nächstes Level', () => {
  const s = completeWord(st({ stufe: 2, moles: [mole(0, 'nest', 'nest')], correct: 9, streak: 5 }), 0);
  assert.equal(s.level, 2); assert.equal(s.score, 4 * 2 * 2);
});

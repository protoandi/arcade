// k52-tm-backspace.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k52-tm-backspace.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { backspace } from '../src/typing.js';
const st = (o = {}) => ({ stufe: 1, mode: 'arcade', level: 1, moles: [], target: -1, correct: 0, errors: 0, chars: 0, score: 0, streak: 0, lives: 5, time: 0, spawnIn: 0.5, over: false, ...o });
const mole = (hole, word, typed = '', left = 5) => ({ hole, word, typed, time: 5, left });
test('Übung: letzten Buchstaben löschen', () => {
  const s = backspace(st({ mode: 'uebung', moles: [mole(1, 'hut', 'hx')], target: 1 }));
  assert.equal(s.moles[0].typed, 'h'); assert.equal(s.target, 1);
});
test('Leer getippt: kein Ziel mehr', () => {
  const s = backspace(st({ mode: 'uebung', moles: [mole(1, 'hut', 'x')], target: 1 }));
  assert.equal(s.moles[0].typed, ''); assert.equal(s.target, -1);
});
test('Arcade oder ohne Ziel: unverändert', () => {
  const a = st({ moles: [mole(1, 'hut', 'h')], target: 1 }); assert.equal(backspace(a), a);
  const b = st({ mode: 'uebung' }); assert.equal(backspace(b), b);
});

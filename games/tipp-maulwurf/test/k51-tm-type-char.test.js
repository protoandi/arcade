// k51-tm-type-char.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k51-tm-type-char.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { typeChar } from '../src/typing.js';
const st = (o = {}) => ({ stufe: 1, mode: 'arcade', level: 1, moles: [], target: -1, correct: 0, errors: 0, chars: 0, score: 0, streak: 0, lives: 5, time: 0, spawnIn: 0.5, over: false, ...o });
const mole = (hole, word, typed = '', left = 5) => ({ hole, word, typed, time: 5, left });
const s0 = st({ moles: [mole(1, 'hut'), mole(6, 'maus')] });
test('Erster Buchstabe wählt den Maulwurf', () => {
  const s = typeChar(s0, 'm');
  assert.equal(s.target, 6); assert.equal(s.moles.find((m) => m.hole === 6).typed, 'm'); assert.equal(s.chars, 1);
});
test('Kein Wort beginnt so: Fehler', () => {
  const s = typeChar(s0, 'x'); assert.equal(s.errors, 1); assert.equal(s.target, -1); assert.equal(s.moles.length, 2);
});
test('Arcade: Vertipper lässt den Maulwurf abtauchen', () => {
  const s = typeChar(typeChar(s0, 'h'), 'a');
  assert.equal(s.moles.length, 1); assert.equal(s.lives, 4); assert.equal(s.errors, 1); assert.equal(s.target, -1);
});
test('Ganzes Wort: Treffer', () => {
  let s = s0; for (const c of 'hut') s = typeChar(s, c);
  assert.equal(s.correct, 1); assert.equal(s.score, 3); assert.equal(s.moles.length, 1); assert.equal(s.chars, 3);
});
test('Übung: Fehler bleibt stehen', () => {
  const s = typeChar(typeChar(st({ ...s0, mode: 'uebung' }), 'h'), 'a');
  assert.equal(s.moles.find((m) => m.hole === 1).typed, 'ha'); assert.equal(s.target, 1); assert.equal(s.lives, 5);
});
test('Spielende: unverändert', () => { const o = st({ over: true }); assert.equal(typeChar(o, 'a'), o); });

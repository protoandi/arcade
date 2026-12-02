// k47-tm-add-char.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k47-tm-add-char.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addChar } from '../src/typing.js';
const m = { hole: 1, word: 'maus', typed: 'ma', time: 5, left: 4 };
test('Richtiger Buchstabe', () => { assert.deepEqual(addChar(m, 'u', 'arcade'), { mole: { ...m, typed: 'mau' }, ok: true }); });
test('Falsch im Arcade: Maulwurf taucht ab', () => { assert.deepEqual(addChar(m, 'x', 'arcade'), { mole: null, ok: false }); });
test('Falsch in der Übung: bleibt stehen, nachfolgende auch falsch', () => {
  const r = addChar(m, 'x', 'uebung'); assert.equal(r.ok, false); assert.equal(r.mole.typed, 'max');
  assert.equal(addChar(r.mole, 's', 'uebung').ok, false);
});

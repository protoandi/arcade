// k46-tm-find-target.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k46-tm-find-target.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findTarget } from '../src/typing.js';
test('Erster Buchstabe wählt das Loch', () => {
  const moles = [{ hole: 3, word: 'hund' }, { hole: 5, word: 'maus' }];
  assert.equal(findTarget(moles, 'm'), 5); assert.equal(findTarget(moles, 'h'), 3); assert.equal(findTarget(moles, 'x'), -1);
});

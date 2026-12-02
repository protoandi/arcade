// k48-tm-score-for.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k48-tm-score-for.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scoreFor } from '../src/typing.js';
test('Punkte', () => {
  assert.equal(scoreFor('maus', 1, 0), 4); assert.equal(scoreFor('maus', 3, 4), 12);
  assert.equal(scoreFor('maus', 3, 5), 24); assert.equal(scoreFor('maus', 2, 12), 24);
});

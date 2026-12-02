// k41-tm-time-for.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k41-tm-time-for.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { timeFor } from '../src/level.js';
test('Reaktion + Länge × Zeit je Buchstabe', () => {
  assert.equal(timeFor('haus', { secPerChar: 0.5 }), 3);
  assert.equal(timeFor('ab', { secPerChar: 1 }), 3);
});

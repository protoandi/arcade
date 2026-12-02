// k45-tm-tick-moles.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k45-tm-tick-moles.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tickMoles } from '../src/moles.js';
test('Zeit läuft ab, abgelaufene Löcher', () => {
  const r = tickMoles([{ hole: 2, word: 'a', typed: '', time: 3, left: 0.05 }, { hole: 7, word: 'b', typed: '', time: 3, left: 2 }], 0.1);
  assert.deepEqual(r.expired, [2]);
  assert.equal(r.moles.length, 1); assert.equal(r.moles[0].hole, 7); assert.ok(Math.abs(r.moles[0].left - 1.9) < 1e-9);
});

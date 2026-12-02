// k43-tm-free-holes.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k43-tm-free-holes.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { freeHoles } from '../src/moles.js';
test('Freie Löcher', () => {
  assert.deepEqual(freeHoles([]), [0, 1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(freeHoles([{ hole: 0 }, { hole: 4 }, { hole: 8 }]), [1, 2, 3, 5, 6, 7]);
});

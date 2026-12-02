// k99-tf-fall-drops.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k99-tf-fall-drops.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fallDrops } from '../src/physics.js';
test('Tropfen fallen mit der Geschwindigkeit der Stufe', () => {
  const d = [{ x: 50, y: 100, kind: 'water' }, { x: 60, y: 0, kind: 'gold' }];
  assert.deepEqual(fallDrops(d, 1, 0.5), [{ x: 50, y: 170, kind: 'water' }, { x: 60, y: 70, kind: 'gold' }]);
  assert.equal(fallDrops(d, 3, 0.5)[0].y, 190);
});
test('Eingabe bleibt unverändert', () => {
  const d = [{ x: 50, y: 100, kind: 'water' }];
  fallDrops(d, 1, 1);
  assert.deepEqual(d, [{ x: 50, y: 100, kind: 'water' }]);
});

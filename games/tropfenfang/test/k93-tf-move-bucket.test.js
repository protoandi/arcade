// k93-tf-move-bucket.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k93-tf-move-bucket.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { moveBucket } from '../src/physics.js';
test('Eimer bewegt sich mit der Richtung', () => {
  assert.deepEqual(moveBucket({ x: 200 }, 1, 0.1), { x: 238 });
  assert.deepEqual(moveBucket({ x: 200 }, -1, 0.1), { x: 162 });
  assert.deepEqual(moveBucket({ x: 200 }, 0, 0.1), { x: 200 });
});
test('Eimer bleibt im Bild', () => {
  assert.equal(moveBucket({ x: 5 }, -1, 1).x, 0);
  assert.equal(moveBucket({ x: 395 }, 1, 1).x, 400);
});
test('Eingabe bleibt unverändert, weitere Felder bleiben', () => {
  const b = { x: 100, extra: 7 };
  const n = moveBucket(b, 1, 0.1);
  assert.deepEqual(b, { x: 100, extra: 7 });
  assert.equal(n.extra, 7);
});

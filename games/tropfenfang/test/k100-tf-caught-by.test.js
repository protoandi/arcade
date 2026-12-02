// k100-tf-caught-by.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k100-tf-caught-by.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { caughtBy } from '../src/physics.js';
const b = { x: 200 };
test('Mitte über dem Eimer, auf Höhe des Eimers: gefangen', () => {
  assert.equal(caughtBy({ x: 240, y: 595 }, b), true);
});
test('Seitliche Grenzen (Eimer von 200 bis 280, Ränder zählen)', () => {
  assert.equal(caughtBy({ x: 200, y: 595 }, b), true);
  assert.equal(caughtBy({ x: 280, y: 595 }, b), true);
  assert.equal(caughtBy({ x: 199.9, y: 595 }, b), false);
  assert.equal(caughtBy({ x: 280.1, y: 595 }, b), false);
});
test('Höhengrenzen (Eimer von 590 bis 606, Tropfen reicht 10 Pixel nach oben und unten)', () => {
  assert.equal(caughtBy({ x: 240, y: 580 }, b), true);
  assert.equal(caughtBy({ x: 240, y: 579 }, b), false);
  assert.equal(caughtBy({ x: 240, y: 616 }, b), true);
  assert.equal(caughtBy({ x: 240, y: 617 }, b), false);
  assert.equal(caughtBy({ x: 240, y: 100 }, b), false);
});

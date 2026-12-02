// k96-tf-spawn-interval.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k96-tf-spawn-interval.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnInterval } from '../src/physics.js';
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`);
test('Abstand sinkt mit der Stufe', () => {
  near(spawnInterval(1), 1.0);
  near(spawnInterval(2), 0.92);
  near(spawnInterval(5), 0.68);
  near(spawnInterval(9), 0.36);
});
test('Abstand nie unter dem Mindestwert', () => {
  near(spawnInterval(10), 0.35);
  near(spawnInterval(30), 0.35);
});

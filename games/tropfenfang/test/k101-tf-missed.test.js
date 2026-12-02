// k101-tf-missed.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k101-tf-missed.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { missed } from '../src/physics.js';
test('Verpasst erst, wenn der Tropfen ganz unten aus dem Bild ist', () => {
  assert.equal(missed({ x: 10, y: 300 }), false);
  assert.equal(missed({ x: 10, y: 640 }), false);
  assert.equal(missed({ x: 10, y: 650 }), false);
  assert.equal(missed({ x: 10, y: 650.1 }), true);
  assert.equal(missed({ x: 10, y: 900 }), true);
});

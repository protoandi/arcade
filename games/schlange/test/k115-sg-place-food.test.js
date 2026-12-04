// k115-sg-place-food.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/schlange/test/k115-sg-place-food.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { placeFood } from '../src/logic.js';
test('Ohne Schlange bestimmt r das Feld, Zeile für Zeile', () => {
  assert.deepEqual(placeFood([], 0), { x: 0, y: 0 });
  assert.deepEqual(placeFood([], 1 / 256), { x: 1, y: 0 });
  assert.deepEqual(placeFood([], 16 / 256), { x: 0, y: 1 });
  assert.deepEqual(placeFood([], 0.9999), { x: 15, y: 15 });
});
test('Felder der Schlange werden übersprungen', () => {
  const s = [{ x: 0, y: 0 }, { x: 1, y: 0 }];
  assert.deepEqual(placeFood(s, 0), { x: 2, y: 0 });
  assert.deepEqual(placeFood(s, 0.9999), { x: 15, y: 15 });
  const t = [{ x: 15, y: 15 }];
  assert.deepEqual(placeFood(t, 0.9999), { x: 14, y: 15 });
});
test('Voll belegtes Feld: kein Futter', () => {
  const alle = [];
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) alle.push({ x, y });
  assert.equal(placeFood(alle, 0.5), null);
});

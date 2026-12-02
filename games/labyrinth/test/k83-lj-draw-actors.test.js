// k83-lj-draw-actors.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k83-lj-draw-actors.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawActors } from '../src/render.js';
import { createState } from '../src/game.js';
const mock = () => { const c = { rects: [], texts: [], styles: [] };
  c.fillRect = (...a) => { c.rects.push(a); c.styles.push(c.fillStyle); }; c.fillText = (...a) => c.texts.push(a[0]); return c; };
test('Spieler und 3 Jäger', () => {
  const c = mock(); drawActors(c, createState());
  assert.deepEqual(c.rects, [[284, 324, 20, 20], [255, 267, 22, 22], [283, 267, 22, 22], [311, 267, 22, 22]]);
  assert.equal(new Set(c.styles).size, 4);
});
test('Verängstigt: alle Jäger gleich', () => {
  const c = mock(); drawActors(c, { ...createState(), scared: 2 }); assert.equal(new Set(c.styles.slice(1)).size, 1);
});

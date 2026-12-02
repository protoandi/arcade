// k106-tf-draw-scene.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k106-tf-draw-scene.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawScene } from '../src/render.js';
import { createState } from '../src/state.js';
const mock = () => { const c = { rects: [], texts: [], styles: [] };
  c.fillRect = (...a) => { c.rects.push(a); c.styles.push(c.fillStyle); }; c.fillText = (...a) => c.texts.push(a[0]); return c; };
test('Hintergrund, Eimer, Tropfen als Quadrate', () => {
  const c = mock(); drawScene(c, { ...createState(), drops: [{ x: 100, y: 50, kind: 'water' }, { x: 300, y: 80, kind: 'gold' }] });
  assert.deepEqual(c.rects, [[0, 0, 480, 640], [200, 590, 80, 16], [90, 40, 20, 20], [290, 70, 20, 20]]);
  assert.equal(new Set(c.styles).size, 4);
});
test('Gift hat eine andere Farbe als Wasser', () => {
  const c = mock(); drawScene(c, { ...createState(), drops: [{ x: 100, y: 50, kind: 'water' }, { x: 200, y: 50, kind: 'poison' }] });
  assert.notEqual(c.styles[2], c.styles[3]);
});

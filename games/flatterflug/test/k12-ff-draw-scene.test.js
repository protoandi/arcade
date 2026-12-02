// k12-ff-draw-scene.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/flatterflug/test/k12-ff-draw-scene.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawScene } from '../src/render.js';
import { createState } from '../src/state.js';
const mock = () => { const c = { rects: [], texts: [], styles: [] };
  c.fillRect = (...a) => { c.rects.push(a); c.styles.push(c.fillStyle); }; c.fillText = (...a) => c.texts.push(a[0]); return c; };
test('Hintergrund, Röhre (2 Teile), Boden, Vogel', () => {
  const c = mock(); drawScene(c, { ...createState(), pipes: [{ x: 300, gapY: 200, passed: false }] });
  assert.deepEqual(c.rects, [[0, 0, 480, 640], [300, 0, 70, 200], [300, 370, 70, 230], [0, 600, 480, 40], [120, 288, 24, 24]]);
  assert.equal(new Set(c.styles).size, 4);
});

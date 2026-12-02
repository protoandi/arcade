// k33-bb-draw-scene.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k33-bb-draw-scene.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawScene } from '../src/render.js';
import { createState } from '../src/state.js';
const mock = () => { const c = { rects: [], texts: [], styles: [] };
  c.fillRect = (...a) => { c.rects.push(a); c.styles.push(c.fillStyle); }; c.fillText = (...a) => c.texts.push(a[0]); return c; };
test('Hintergrund, 60 Steine, Schläger, Ball', () => {
  const c = mock(); drawScene(c, createState());
  assert.equal(c.rects.length, 63);
  assert.deepEqual(c.rects[0], [0, 0, 640, 480]);
  assert.deepEqual(c.rects[1], [12, 60, 58, 18]);
  assert.deepEqual(c.rects.slice(-2), [[275, 440, 90, 12], [316, 432, 8, 8]]);
  assert.notEqual(c.styles[1], c.styles[11]);
});
test('Gefallene Steine werden nicht gezeichnet', () => {
  const s = createState(); s.bricks = s.bricks.map((b, i) => ({ ...b, alive: i < 5 }));
  const c = mock(); drawScene(c, s); assert.equal(c.rects.length, 8);
});

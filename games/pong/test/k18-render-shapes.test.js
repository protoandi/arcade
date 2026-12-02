// k18-render-shapes.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k18-render-shapes.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { render } from '../src/render.js';
import { createState } from '../src/state.js';
const mock = () => { const c = { rects: [], texts: [], fillStyle: '', font: '' };
  c.fillRect = (...a) => c.rects.push(a); c.fillText = (...a) => c.texts.push(a); return c; };
test('Feld, Schläger, Ball', () => {
  const c = mock(); render(c, createState());
  assert.deepEqual(c.rects[0], [0, 0, 800, 500]);
  assert.deepEqual(c.rects.slice(1, 4), [[20, 210, 12, 80], [768, 210, 12, 80], [395, 245, 10, 10]]);
});

// k19-render-text.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k19-render-text.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { render } from '../src/render.js';
import { createState } from '../src/state.js';
const mock = () => { const c = { rects: [], texts: [], fillStyle: '', font: '' };
  c.fillRect = (...a) => c.rects.push(a); c.fillText = (...a) => c.texts.push(a); return c; };
test('Punktestand', () => {
  const c = mock(); render(c, { ...createState(), score: { left: 3, right: 1 } });
  assert.deepEqual(c.texts.slice(0, 2), [['3', 200, 40], ['1', 600, 40]]);
});
test('Sieger-Text', () => {
  const c = mock(); render(c, { ...createState(), over: true, winner: 'right' });
  assert.ok(c.texts.some(t => t[0] === 'Rechts gewinnt'));
});

// k13-ff-draw-hud.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/flatterflug/test/k13-ff-draw-hud.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawHud } from '../src/render.js';
import { createState } from '../src/state.js';
const mock = () => { const c = { rects: [], texts: [], styles: [] };
  c.fillRect = (...a) => { c.rects.push(a); c.styles.push(c.fillStyle); }; c.fillText = (...a) => c.texts.push(a[0]); return c; };
test('Vor dem Start: Punkte und Hinweis', () => {
  const c = mock(); drawHud(c, createState(), 3);
  assert.deepEqual(c.texts, ['0', 'LEERTASTE = FLATTERN']);
});
test('Spielende: GAME OVER und Rekord', () => {
  const c = mock(); drawHud(c, { ...createState(), started: true, over: true, score: 4 }, 9);
  assert.deepEqual(c.texts, ['4', 'GAME OVER', 'REKORD 9']);
});

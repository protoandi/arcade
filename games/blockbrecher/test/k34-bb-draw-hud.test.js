// k34-bb-draw-hud.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k34-bb-draw-hud.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawHud } from '../src/render.js';
import { createState } from '../src/state.js';
const mock = () => { const c = { rects: [], texts: [], styles: [] };
  c.fillRect = (...a) => { c.rects.push(a); c.styles.push(c.fillStyle); }; c.fillText = (...a) => c.texts.push(a[0]); return c; };
test('Start', () => { const c = mock(); drawHud(c, createState()); assert.deepEqual(c.texts, ['PUNKTE 0', 'LEBEN 3', 'LEERTASTE = START']); });
test('Im Spiel', () => { const c = mock(); drawHud(c, { ...createState(), stuck: false, score: 40 }); assert.deepEqual(c.texts, ['PUNKTE 40', 'LEBEN 3']); });
test('Gewonnen / verloren', () => {
  let c = mock(); drawHud(c, { ...createState(), over: true, won: true }); assert.deepEqual(c.texts.slice(2), ['GEWONNEN!', 'LEERTASTE = NEU']);
  c = mock(); drawHud(c, { ...createState(), over: true, lives: 0 }); assert.deepEqual(c.texts.slice(1), ['LEBEN 0', 'GAME OVER', 'LEERTASTE = NEU']);
});

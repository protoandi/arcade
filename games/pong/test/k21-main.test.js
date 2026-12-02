// k21-main.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k21-main.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('main.js verdrahtet Spielschleife und Tasten', () => {
  const m = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  for (const s of ['requestAnimationFrame', 'keydown', 'keyup', 'getElementById', 'step(', 'render(', 'aiMove(', 'pressedToDirs(', 'togglePause(', 'createState('])
    assert.ok(m.includes(s), 'fehlt: ' + s);
  assert.match(m, /from '\.\/game\.js'/); assert.match(m, /from '\.\/render\.js'/);
});

// k36-bb-main.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k36-bb-main.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('main.js verdrahtet Schleife und Tasten', () => {
  const m = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  for (const s of ['requestAnimationFrame', 'keydown', 'keyup', "getElementById('spiel')", 'step(', 'press(', 'render(', 'pressedToDir(', 'createState('])
    assert.ok(m.includes(s), 'fehlt: ' + s);
});

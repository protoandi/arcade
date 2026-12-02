// k109-tf-main.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k109-tf-main.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('main.js verdrahtet Schleife, Tasten, Zeiger, Rekord', () => {
  const m = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  for (const s of ['requestAnimationFrame', 'keydown', 'keyup', 'pointermove', "getElementById('spiel')", 'step(', 'dirFromKeys(', 'render(', 'createState(', 'localStorage'])
    assert.ok(m.includes(s), 'fehlt: ' + s);
});

// k108-tf-index-html.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k108-tf-index-html.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('index.html lädt das Spiel', () => {
  const h = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const s of ['<canvas id="spiel" width="480" height="640">', 'type="module"', 'src/main.js', '../../arcade.css', '../../index.html'])
    assert.ok(h.includes(s), 'fehlt: ' + s);
});

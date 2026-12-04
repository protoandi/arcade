---
status: getestet
projekt: arcade
prio: 2
sprint: 2
stufe: 1
schaetzung: 6
von: mensch
erstellt: 2026-12-02
---
## Ziel
Tropfenfang: `main.js` startet Spielschleife, Tasten und Rekord.

## Schritte
Datei: `games/tropfenfang/src/main.js` (ganze Datei) · Erwartete Werte stehen in `games/tropfenfang/test/k109-tf-main.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```js
// main.js – Einstieg im Browser: Pfeiltasten/A-D oder Zeigen, Spielschleife, Rekord im localStorage. Abhängig: state, game, render
import { createState } from './state.js';
import { step, dirFromKeys } from './game.js';
import { render } from './render.js';
import { W, BUCKET_W } from './config.js';

const canvas = document.getElementById('spiel');
const ctx = canvas.getContext('2d');
const keys = new Set();
let s = createState();
let best = Number(localStorage.getItem('tropfenfang-rekord') || 0);
let last = 0;

// Tasten merken; Leertaste startet nach Spielende neu
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && s.over) s = createState();
  if (e.key.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
  keys.add(e.key);
});
document.addEventListener('keyup', (e) => keys.delete(e.key));
// Zeigen (Maus, Touch): Eimer folgt der Zeigerposition
canvas.addEventListener('pointermove', (e) => {
  const r = canvas.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * W - BUCKET_W / 2;
  s = { ...s, bucket: { x: Math.min(W - BUCKET_W, Math.max(0, x)) } };
});
canvas.addEventListener('pointerdown', () => { if (s.over) s = createState(); });

// Ein Frame: Schritt rechnen, Rekord merken, zeichnen
function frame(t) {
  const dt = Math.min((t - last) / 1000, 0.05);
  last = t;
  s = step(s, dirFromKeys(keys), dt, Math.random);
  if (s.score > best) { best = s.score; localStorage.setItem('tropfenfang-rekord', String(best)); }
  render(ctx, s, best);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

```

## Test
`node --test games/tropfenfang/test/k109-tf-main.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi

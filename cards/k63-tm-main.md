---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 7
von: mensch
erstellt: 2026-11-27
---
## Ziel
Tipp-Maulwurf: `main.js` verbindet Menü, Tastatur und Spielschleife.

## Schritte
Datei: `games/tipp-maulwurf/src/main.js` (ganze Datei) · Erwartete Werte stehen in `games/tipp-maulwurf/test/k63-tm-main.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```js
// main.js – Einstieg im Browser: Menü, Tippen, Rücktaste, Esc, Spielschleife. Abhängig: game, typing, render
import { createState, step, menuKey } from './game.js';
import { typeChar, backspace } from './typing.js';
import { render } from './render.js';

const ctx = document.getElementById('spiel').getContext('2d');
let screen = 'menu';
let menu = { stufe: 1, mode: 'arcade' };
let s = null;
let last = 0;

// Tasten: im Menü Auswahl und Enter, im Spiel Buchstaben, Rücktaste (Übung), Esc beendet
document.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || (e.altKey && e.key.length !== 1)) return;
  if (screen === 'menu') {
    if (e.key === 'Enter') { s = createState(menu.stufe, menu.mode); screen = 'play'; }
    else menu = menuKey(menu, e.key);
    e.preventDefault();
    return;
  }
  if (s.over) { if (e.key === 'Enter') screen = 'menu'; e.preventDefault(); return; }
  if (e.key === 'Backspace') s = backspace(s);
  else if (e.key === 'Escape') s = { ...s, over: true };
  else if (e.key.length === 1 && e.key !== ' ') s = typeChar(s, e.key);
  else return;
  e.preventDefault();
});

// Ein Frame: im Spiel Schritt rechnen, dann zeichnen
function frame(t) {
  const dt = Math.min((t - last) / 1000, 0.05);
  last = t;
  if (screen === 'play') s = step(s, dt, Math.random);
  render(ctx, screen === 'menu' ? { screen, menu } : { screen, state: s });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

```

## Test
`node --test games/tipp-maulwurf/test/k63-tm-main.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 749e133, 106s – Die Datei `games/tipp-maulwurf/src/main.js` wurde vollständig mit dem neuen Inhalt überschrieben. Sie enthält nun die vollständige Implementierung von main.js mit Menü-, Tastatur- und Spielschleifen-Logik.

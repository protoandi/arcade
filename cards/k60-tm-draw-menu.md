---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 4
von: mensch
erstellt: 2026-11-27
---
## Ziel
Tipp-Maulwurf: Das Startmenü zeigt Stufe und Modus.

## Schritte
Datei: `games/tipp-maulwurf/src/render.js` · Funktion: `drawMenu(ctx, menu)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k60-tm-draw-menu.test.js` (nur lesen).
1. Ersetze in `drawMenu` nur die Zeile `throw new Error('TODO k60');` durch:
```js
  ctx.fillStyle = '#05001a';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff00e6';
  ctx.font = 'bold 48px monospace';
  ctx.fillText('TIPP-MAULWURF', W / 2, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px monospace';
  ctx.fillText('STUFE ' + menu.stufe + ': ' + STUFEN[menu.stufe - 1], W / 2, 280);
  ctx.fillText('MODUS: ' + (menu.mode === 'arcade' ? 'ARCADE' : 'ÜBUNG'), W / 2, 330);
  ctx.font = 'bold 16px monospace';
  ctx.fillText('1–5 / ↑↓ STUFE · ←→ MODUS · ENTER = START', W / 2, 440);
```

## Test
`node --test games/tipp-maulwurf/test/k60-tm-draw-menu.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit b750831, 163s – `drawMenu` in render.js ersetzt – zeigt Titel, Stufe (STUFE 3: MITTEL), Modus (ÜBUNG) und Steuerungshinweis.

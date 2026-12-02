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
Tipp-Maulwurf: Am Spielende stehen Punkte, Treffsicherheit und Tempo.

## Schritte
Datei: `games/tipp-maulwurf/src/render.js` · Funktion: `drawOver(ctx, state)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k61-tm-draw-over.test.js` (nur lesen).
1. Ersetze in `drawOver` nur die Zeile `throw new Error('TODO k61');` durch:
```js
  const st = stats(state);
  ctx.fillStyle = '#000000';
  ctx.fillRect(100, 180, W - 200, 240);
  ctx.fillStyle = '#ffe600';
  ctx.textAlign = 'center';
  ctx.font = 'bold 40px monospace';
  ctx.fillText('GAME OVER', W / 2, 240);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('PUNKTE ' + state.score + ' · LEVEL ' + state.level, W / 2, 300);
  ctx.fillText('TREFFSICHER ' + st.accuracy + ' % · ' + st.wpm + ' WPM', W / 2, 340);
  ctx.fillText('ENTER = MENÜ', W / 2, 390);
```
2. Nutze `stats` aus game.js (Karte 55).

## Test
`node --test games/tipp-maulwurf/test/k61-tm-draw-over.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 222018e, 111s – Die `drawOver`-Funktion in render.js wurde implementiert: Sie zeigt GAME OVER, Punkte, Level, Treffsicherheit und WPM mit den Werten aus stats(state).

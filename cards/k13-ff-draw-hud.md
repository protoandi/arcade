---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 5
von: mensch
erstellt: 2026-11-27
---
## Ziel
Flatterflug: Punkte, Starthinweis und Spielende werden angezeigt.

## Schritte
Datei: `games/flatterflug/src/render.js` · Funktion: `drawHud(ctx, state, best)` · Erwartete Werte stehen in `games/flatterflug/test/k13-ff-draw-hud.test.js` (nur lesen).
1. Ersetze in `drawHud` nur die Zeile `throw new Error('TODO k13');` durch:
```js
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = 'bold 40px monospace';
  ctx.fillText(String(state.score), W / 2, 70);
  ctx.font = 'bold 18px monospace';
  if (!state.started) ctx.fillText('LEERTASTE = FLATTERN', W / 2, H / 2 - 60);
  if (state.over) {
    ctx.fillText('GAME OVER', W / 2, H / 2 - 60);
    ctx.fillText('REKORD ' + best, W / 2, H / 2 - 30);
  }
```

## Test
`node --test games/flatterflug/test/k13-ff-draw-hud.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 39b3c03, 77s – Die Funktion `drawHud` in `render.js` wurde implementiert – sie zeigt den Punktestand, den Starthinweis "LEERTASTE = FLATTERN" und bei Spielende "GAME OVER" sowie den Rekord "REKORD X".

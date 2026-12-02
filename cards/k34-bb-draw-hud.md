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
Blockbrecher: Punkte, Leben und Hinweise werden angezeigt.

## Schritte
Datei: `games/blockbrecher/src/render.js` · Funktion: `drawHud(ctx, state)` · Erwartete Werte stehen in `games/blockbrecher/test/k34-bb-draw-hud.test.js` (nur lesen).
1. Ersetze in `drawHud` nur die Zeile `throw new Error('TODO k34');` durch:
```js
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('PUNKTE ' + state.score, 12, 34);
  ctx.textAlign = 'right';
  ctx.fillText('LEBEN ' + state.lives, W - 12, 34);
  ctx.textAlign = 'center';
  if (state.over) {
    ctx.fillText(state.won ? 'GEWONNEN!' : 'GAME OVER', W / 2, H / 2 + 40);
    ctx.fillText('LEERTASTE = NEU', W / 2, H / 2 + 70);
  } else if (state.stuck) {
    ctx.fillText('LEERTASTE = START', W / 2, H / 2 + 40);
  }
```

## Test
`node --test games/blockbrecher/test/k34-bb-draw-hud.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 053438b, 78s – `drawHud` in `games/blockbrecher/src/render.js` wurde durch die angegebene Implementierung ersetzt, die Punkte, Leben und Hinweise (Start/Game Over/Gewonnen) auf dem HUD anzeigt.

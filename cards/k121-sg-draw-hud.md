---
status: offen
projekt: arcade
prio: 2
sprint: 3
stufe: 1
schaetzung: 4
von: mensch
erstellt: 2026-12-04
---
## Ziel
Schlange: Punkte und Spielende werden angezeigt.

## Schritte
Datei: `games/schlange/src/render.js` · Funktion: `drawHud(ctx, state, best)` · Erwartete Werte stehen in `games/schlange/test/k121-sg-draw-hud.test.js` (nur lesen).
1. Ersetze in `drawHud` nur die Zeile `throw new Error('TODO k121');` durch:
```js
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = 'bold 28px monospace';
  ctx.fillText(String(state.score), W / 2, 40);
  if (state.over) {
    ctx.font = 'bold 18px monospace';
    ctx.fillText('GAME OVER', W / 2, H / 2 - 30);
    ctx.fillText('REKORD ' + best, W / 2, H / 2);
    ctx.fillText('LEERTASTE = NEU', W / 2, H / 2 + 30);
  }
```

## Test
`node --test games/schlange/test/k121-sg-draw-hud.test.js`

## Ergebnis
-

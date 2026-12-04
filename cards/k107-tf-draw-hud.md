---
status: getestet
projekt: arcade
prio: 2
sprint: 2
stufe: 1
schaetzung: 5
von: mensch
erstellt: 2026-12-02
---
## Ziel
Tropfenfang: Punkte, Leben und Spielende werden angezeigt.

## Schritte
Datei: `games/tropfenfang/src/render.js` · Funktion: `drawHud(ctx, state, best)` · Erwartete Werte stehen in `games/tropfenfang/test/k107-tf-draw-hud.test.js` (nur lesen).
1. Ersetze in `drawHud` nur die Zeile `throw new Error('TODO k107');` durch:
```js
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = 'bold 40px monospace';
  ctx.fillText(String(state.score), W / 2, 70);
  ctx.font = 'bold 18px monospace';
  ctx.fillText('♥'.repeat(Math.max(0, state.lives)), W / 2, 100);
  if (state.over) {
    ctx.fillText('GAME OVER', W / 2, H / 2 - 60);
    ctx.fillText('REKORD ' + best, W / 2, H / 2 - 30);
    ctx.fillText('LEERTASTE = NEU', W / 2, H / 2);
  }
```

## Test
`node --test games/tropfenfang/test/k107-tf-draw-hud.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi

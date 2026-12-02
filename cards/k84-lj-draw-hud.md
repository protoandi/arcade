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
Labyrinth-Jagd: Punkte, Level, Leben und Meldungen werden angezeigt.

## Schritte
Datei: `games/labyrinth/src/render.js` · Funktion: `drawHud(ctx, state)` · Erwartete Werte stehen in `games/labyrinth/test/k84-lj-draw-hud.test.js` (nur lesen).
1. Ersetze in `drawHud` nur die Zeile `throw new Error('TODO k84');` durch:
```js
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('PUNKTE ' + state.score, 12, 28);
  ctx.textAlign = 'center';
  ctx.fillText('LEVEL ' + state.level, W / 2, 28);
  ctx.textAlign = 'right';
  ctx.fillText('LEBEN ' + state.lives, W - 12, 28);
  ctx.textAlign = 'center';
  if (state.over) { ctx.fillText('GAME OVER', W / 2, H / 2); ctx.fillText('LEERTASTE = NEU', W / 2, H / 2 + 28); }
  if (state.won) { ctx.fillText('LEVEL GESCHAFFT!', W / 2, H / 2); ctx.fillText('LEERTASTE = WEITER', W / 2, H / 2 + 28); }
```

## Test
`node --test games/labyrinth/test/k84-lj-draw-hud.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit bcd8c5d, 68s – Die `drawHud`-Funktion in `games/labyrinth/src/render.js` wurde implementiert. Sie zeigt Punkte, Level und Leben an und gibt GAME OVER bzw. LEVEL GESCHAFFT! bei entsprechenden Status-Werten aus.

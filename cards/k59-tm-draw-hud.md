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
Tipp-Maulwurf: Level, Punkte, Leben und Serie werden angezeigt.

## Schritte
Datei: `games/tipp-maulwurf/src/render.js` · Funktion: `drawHud(ctx, state)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k59-tm-draw-hud.test.js` (nur lesen).
1. Ersetze in `drawHud` nur die Zeile `throw new Error('TODO k59');` durch:
```js
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('LEVEL ' + state.level, 20, 40);
  ctx.fillText('PUNKTE ' + state.score, 200, 40);
  ctx.fillText(state.mode === 'arcade' ? '♥'.repeat(state.lives) : 'ÜBUNG', 450, 40);
  ctx.fillText('SERIE ' + state.streak, 640, 40);
```

## Test
`node --test games/tipp-maulwurf/test/k59-tm-draw-hud.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 0847d2a, 59s – Die Zeile `throw new Error('TODO k59');` in `drawHud` wurde durch die HUD-Zeichnung ersetzt, die Level, Punkte, Leben/Serie über `ctx.fillText` rendert.

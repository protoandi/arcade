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
Schlange: Hintergrund, Futter und Schlange werden gezeichnet.

## Schritte
Datei: `games/schlange/src/render.js` · Funktion: `drawScene(ctx, state)` · Erwartete Werte stehen in `games/schlange/test/k120-sg-draw-scene.test.js` (nur lesen).
1. Ersetze in `drawScene` nur die Zeile `throw new Error('TODO k120');` durch:
```js
  ctx.fillStyle = '#05001a';
  ctx.fillRect(0, 0, W, H);
  if (state.food) {
    ctx.fillStyle = '#ff00e6';
    ctx.fillRect(state.food.x * CELL + 1, state.food.y * CELL + 1, CELL - 2, CELL - 2);
  }
  ctx.fillStyle = '#39ff14';
  for (const p of state.snake) ctx.fillRect(p.x * CELL + 1, p.y * CELL + 1, CELL - 2, CELL - 2);
```

## Test
`node --test games/schlange/test/k120-sg-draw-scene.test.js`

## Ergebnis
-

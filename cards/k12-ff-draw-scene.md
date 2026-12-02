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
Flatterflug: Hintergrund, Röhren, Boden und Vogel werden gezeichnet.

## Schritte
Datei: `games/flatterflug/src/render.js` · Funktion: `drawScene(ctx, state)` · Erwartete Werte stehen in `games/flatterflug/test/k12-ff-draw-scene.test.js` (nur lesen).
1. Ersetze in `drawScene` nur die Zeile `throw new Error('TODO k12');` durch:
```js
  ctx.fillStyle = '#05001a';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#39ff14';
  for (const p of state.pipes) {
    ctx.fillRect(p.x, 0, PIPE_W, p.gapY);
    ctx.fillRect(p.x, p.gapY + GAP, PIPE_W, GROUND - p.gapY - GAP);
  }
  ctx.fillStyle = '#ff00e6';
  ctx.fillRect(0, GROUND, W, H - GROUND);
  ctx.fillStyle = '#ffe600';
  ctx.fillRect(BIRD_X, state.bird.y, BIRD_SIZE, BIRD_SIZE);
```

## Test
`node --test games/flatterflug/test/k12-ff-draw-scene.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 2ff4421, 63s – Die Funktion `drawScene` in `render.js` wurde ersetzt – sie zeichnet nun Hintergrund, Röhren (obere und untere Teile), Boden und Vogel in den Canvas.

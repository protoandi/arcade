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
Blockbrecher: Hintergrund, Steine, Schläger und Ball werden gezeichnet.

## Schritte
Datei: `games/blockbrecher/src/render.js` · Funktion: `drawScene(ctx, state)` · Erwartete Werte stehen in `games/blockbrecher/test/k33-bb-draw-scene.test.js` (nur lesen).
1. Ersetze in `drawScene` nur die Zeile `throw new Error('TODO k33');` durch:
```js
  ctx.fillStyle = '#05001a';
  ctx.fillRect(0, 0, W, H);
  for (const b of state.bricks) {
    if (!b.alive) continue;
    ctx.fillStyle = ROW_COLORS[b.row % ROW_COLORS.length];
    ctx.fillRect(b.x, b.y, b.w, b.h);
  }
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(state.paddle.x, state.paddle.y, state.paddle.w, state.paddle.h);
  ctx.fillRect(state.ball.x, state.ball.y, state.ball.size, state.ball.size);
```

## Test
`node --test games/blockbrecher/test/k33-bb-draw-scene.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 407e6ec, 71s – drawScene wurde in render.js implementiert – Hintergrund, Steine, Schläger und Ball werden gezeichnet.

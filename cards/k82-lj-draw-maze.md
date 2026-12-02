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
Labyrinth-Jagd: Wände, Punkte und Kraftpillen werden gezeichnet.

## Schritte
Datei: `games/labyrinth/src/render.js` · Funktion: `drawMaze(ctx, state)` · Erwartete Werte stehen in `games/labyrinth/test/k82-lj-draw-maze.test.js` (nur lesen).
1. Ersetze in `drawMaze` nur die Zeile `throw new Error('TODO k82');` durch:
```js
  ctx.fillStyle = '#05001a';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1f51ff';
  state.maze.walls.forEach((row, y) => row.forEach((wall, x) => { if (wall) ctx.fillRect(x * TILE, HUD + y * TILE, TILE, TILE); }));
  ctx.fillStyle = '#ffffff';
  for (const d of state.dots) { const [x, y] = d.split(',').map(Number); ctx.fillRect(x * TILE + TILE / 2 - 2, HUD + y * TILE + TILE / 2 - 2, 4, 4); }
  ctx.fillStyle = '#ff00e6';
  for (const d of state.pills) { const [x, y] = d.split(',').map(Number); ctx.fillRect(x * TILE + TILE / 2 - 6, HUD + y * TILE + TILE / 2 - 6, 12, 12); }
```

## Test
`node --test games/labyrinth/test/k82-lj-draw-maze.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 4d3941b, 82s – Die Funktion `drawMaze` in `render.js` wurde ersetzt: Hintergrund, Wände, Punkte und Kraftpillen werden nun gezeichnet.

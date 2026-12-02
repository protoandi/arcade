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
Labyrinth-Jagd: Spieler und Jäger werden gezeichnet.

## Schritte
Datei: `games/labyrinth/src/render.js` · Funktion: `drawActors(ctx, state)` · Erwartete Werte stehen in `games/labyrinth/test/k83-lj-draw-actors.test.js` (nur lesen).
1. Ersetze in `drawActors` nur die Zeile `throw new Error('TODO k83');` durch:
```js
  ctx.fillStyle = '#ffe600';
  ctx.fillRect(state.player.x * TILE + 4, HUD + state.player.y * TILE + 4, TILE - 8, TILE - 8);
  state.hunters.forEach((h, i) => {
    ctx.fillStyle = state.scared > 0 ? '#00e5ff' : HUNTER_COLORS[i % HUNTER_COLORS.length];
    ctx.fillRect(h.x * TILE + 3, HUD + h.y * TILE + 3, TILE - 6, TILE - 6);
  });
```

## Test
`node --test games/labyrinth/test/k83-lj-draw-actors.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 61db29b, 69s – Ich habe die Funktion `drawActors` in `render.js` ersetzt. Der Spieler wird nun gelb gezeichnet, Jäger in ihren jeweiligen Farben, und bei `scared > 0` alle cyan.

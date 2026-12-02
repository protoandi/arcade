---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 3
von: mensch
erstellt: 2026-11-27
---
## Ziel
Labyrinth-Jagd: Bewegung um ein Feld, Wände halten auf.

## Schritte
Datei: `games/labyrinth/src/maze.js` · Funktion: `tryMove(maze, pos, dir)` · Erwartete Werte stehen in `games/labyrinth/test/k68-lj-try-move.test.js` (nur lesen).
1. Ersetze in `tryMove` nur die Zeile `throw new Error('TODO k68');` durch:
```js
  if (!dir) return pos;
  const x = pos.x + DIRS[dir][0], y = pos.y + DIRS[dir][1];
  return isWall(maze, x, y) ? pos : { ...pos, x, y };
```

## Test
`node --test games/labyrinth/test/k68-lj-try-move.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit b36e04d, 63s – Die `tryMove`-Funktion in `maze.js` wurde durch die angegebene Implementierung ersetzt, die Bewegung in die Richtung ausführt oder an Wänden bzw. bei keiner Richtung stehen bleibt.

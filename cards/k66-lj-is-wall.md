---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 2
von: mensch
erstellt: 2026-11-27
---
## Ziel
Labyrinth-Jagd: Wände und Kartenrand werden erkannt.

## Schritte
Datei: `games/labyrinth/src/maze.js` · Funktion: `isWall(maze, x, y)` · Erwartete Werte stehen in `games/labyrinth/test/k66-lj-is-wall.test.js` (nur lesen).
1. Ersetze in `isWall` nur die Zeile `throw new Error('TODO k66');` durch:
```js
  return x < 0 || y < 0 || x >= maze.w || y >= maze.h || maze.walls[y][x];
```

## Test
`node --test games/labyrinth/test/k66-lj-is-wall.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit dbb3136, 43s – In `isWall` wurde die TODO-Zeile durch die Implementierung ersetzt, die sowohl Kartenausgrenzung (x < 0, y < 0, x >= maze.w, y >= maze.h) als auch Wand-Felder (maze.walls[y][x]) erkennt.

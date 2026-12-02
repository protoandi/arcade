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
Labyrinth-Jagd: Der Spieler biegt ab, sobald es geht, und läuft weiter.

## Schritte
Datei: `games/labyrinth/src/actors.js` · Funktion: `playerStep(maze, player)` · Erwartete Werte stehen in `games/labyrinth/test/k72-lj-player-step.test.js` (nur lesen).
1. Ersetze in `playerStep` nur die Zeile `throw new Error('TODO k72');` durch:
```js
  const turn = player.next !== null && !isWall(maze, player.x + DIRS[player.next][0], player.y + DIRS[player.next][1]);
  const dir = turn ? player.next : player.dir;
  return { ...tryMove(maze, player, dir), dir, next: turn ? null : player.next };
```
2. Nutze `isWall` und `tryMove` aus maze.js (Karten 66, 68).

## Test
`node --test games/labyrinth/test/k72-lj-player-step.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 6e6e68e, 71s – Die Funktion `playerStep` in `games/labyrinth/src/actors.js` wurde ersetzt. Die Logik prüft, ob der nächste Wunsch (`player.next`) frei ist und biegt ab, wenn möglich. Ansonsten wird in `player.dir` weiterbewegt. Der gewünschte Richtungswechsel wird solange gemerkt, bis er ausgeführt wurde.

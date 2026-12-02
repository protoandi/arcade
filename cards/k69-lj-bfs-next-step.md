---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 6
von: mensch
erstellt: 2026-11-27
---
## Ziel
Labyrinth-Jagd: Die Wegsuche findet den nächsten Schritt zum Ziel.

## Schritte
Datei: `games/labyrinth/src/maze.js` · Funktion: `bfsNextStep(maze, from, to)` · Erwartete Werte stehen in `games/labyrinth/test/k69-lj-bfs-next-step.test.js` (nur lesen).
1. Ersetze in `bfsNextStep` nur die Zeile `throw new Error('TODO k69');` durch:
```js
  const key = (p) => p.x + ',' + p.y;
  const prev = new Map([[key(from), null]]);
  const queue = [from];
  while (queue.length) {
    const c = queue.shift();
    if (key(c) === key(to)) break;
    for (const n of neighbors(maze, c)) {
      if (!prev.has(key(n))) { prev.set(key(n), c); queue.push(n); }
    }
  }
  if (key(to) === key(from) || !prev.has(key(to))) return { x: from.x, y: from.y };
  let c = to;
  while (key(prev.get(key(c))) !== key(from)) c = prev.get(key(c));
  return { x: c.x, y: c.y };
```
2. Nutze `neighbors` (Karte 67). Schlüssel für Felder: x + ',' + y.

## Test
`node --test games/labyrinth/test/k69-lj-bfs-next-step.test.js`

## Ergebnis
- Nacht 2026-12-01: Zeitlimit 900s überschritten
- Nacht 2026-12-01: getestet, Commit 043d0aa, 174s – bfsNextStep mit BFS-Implementierung ersetzt. Der Algorithmus verfolgt den kürzesten Weg von from nach to und gibt den ersten Nachbar auf diesem Weg zurück. Sonderfälle (Start==Ziel oder unerreichbar) bleiben am Startposition stehen.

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
Labyrinth-Jagd: Verängstigte Jäger fliehen vor dem Spieler.

## Schritte
Datei: `games/labyrinth/src/maze.js` · Funktion: `fleeStep(maze, from, threat)` · Erwartete Werte stehen in `games/labyrinth/test/k70-lj-flee-step.test.js` (nur lesen).
1. Ersetze in `fleeStep` nur die Zeile `throw new Error('TODO k70');` durch:
```js
  const ns = neighbors(maze, from);
  if (!ns.length) return { x: from.x, y: from.y };
  const dist = (p) => Math.abs(p.x - threat.x) + Math.abs(p.y - threat.y);
  let best = ns[0];
  for (const n of ns) if (dist(n) > dist(best)) best = n;
  return { x: best.x, y: best.y };
```
2. Nutze `neighbors` (Karte 67). Bei Gleichstand gewinnt das erste Feld.

## Test
`node --test games/labyrinth/test/k70-lj-flee-step.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit b2c8acc, 80s – Die Funktion `fleeStep` in `maze.js` wurde ersetzt. Sie findet nun über `neighbors` die freien Nachbarfelder, berechnet den Manhattan-Abstand zur Bedrohung und gibt das Feld mit dem größten Abstand zurück (bei Gleichstand das erste).

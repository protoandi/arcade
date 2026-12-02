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
Blockbrecher: Getroffene Steine verschwinden und geben Punkte.

## Schritte
Datei: `games/blockbrecher/src/bricks.js` · Funktion: `hitBrick(ball, bricks)` · Erwartete Werte stehen in `games/blockbrecher/test/k28-bb-hit-brick.test.js` (nur lesen).
1. Ersetze in `hitBrick` nur die Zeile `throw new Error('TODO k28');` durch:
```js
  const i = bricks.findIndex((b) => b.alive && overlap(ball, b));
  if (i < 0) return { ball, bricks, points: 0 };
  const b = bricks[i];
  const ox = Math.min(ball.x + ball.size, b.x + b.w) - Math.max(ball.x, b.x);
  const oy = Math.min(ball.y + ball.size, b.y + b.h) - Math.max(ball.y, b.y);
  const nb = ox < oy ? { ...ball, vx: -ball.vx } : { ...ball, vy: -ball.vy };
  return { ball: nb, bricks: bricks.map((x, j) => (j === i ? { ...x, alive: false } : x)), points: (ROWS - b.row) * 10 };
```
2. Nutze `overlap` aus physics.js (Karte 21). Punkte: obere Reihen zählen mehr.

## Test
`node --test games/blockbrecher/test/k28-bb-hit-brick.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit ccc47bf, 78s – Die `hitBrick`-Funktion in `bricks.js` wurde implementiert. Sie findet den ersten lebenden Stein, der mit dem Ball überlappt, kehrt die Geschwindigkeit basierend auf der kleineren Überlappungsseite um, entfernt den Stein und berechnet die Punkte nach Reihe.

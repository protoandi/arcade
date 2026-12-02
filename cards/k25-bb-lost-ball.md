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
Blockbrecher: Ein verlorener Ball wird erkannt.

## Schritte
Datei: `games/blockbrecher/src/physics.js` · Funktion: `lostBall(ball)` · Erwartete Werte stehen in `games/blockbrecher/test/k25-bb-lost-ball.test.js` (nur lesen).
1. Ersetze in `lostBall` nur die Zeile `throw new Error('TODO k25');` durch:
```js
  return ball.y > H;
```

## Test
`node --test games/blockbrecher/test/k25-bb-lost-ball.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 729946e, 34s – Die Zeile `throw new Error('TODO k25');` in der Funktion `lostBall` wurde durch `return ball.y > H;` ersetzt.

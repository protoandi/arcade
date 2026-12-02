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
Blockbrecher: Der Ball bewegt sich.

## Schritte
Datei: `games/blockbrecher/src/physics.js` · Funktion: `moveBall(ball, dt)` · Erwartete Werte stehen in `games/blockbrecher/test/k19-bb-move-ball.test.js` (nur lesen).
1. Ersetze in `moveBall` nur die Zeile `throw new Error('TODO k19');` durch:
```js
  return { ...ball, x: ball.x + ball.vx * dt, y: ball.y + ball.vy * dt };
```

## Test
`node --test games/blockbrecher/test/k19-bb-move-ball.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 3d990c9, 37s – Die Zeile `throw new Error('TODO k19');` in `moveBall` wurde durch die Berechnung der neuen Ballposition ersetzt, die x und y um die Geschwindigkeit multipliziert mit der Zeitdifferenz aktualisiert.

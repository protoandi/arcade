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
Blockbrecher: Vor dem Abschuss liegt der Ball auf dem Schläger.

## Schritte
Datei: `games/blockbrecher/src/physics.js` · Funktion: `followPaddle(ball, paddle)` · Erwartete Werte stehen in `games/blockbrecher/test/k23-bb-follow-paddle.test.js` (nur lesen).
1. Ersetze in `followPaddle` nur die Zeile `throw new Error('TODO k23');` durch:
```js
  return { ...ball, x: paddle.x + paddle.w / 2 - ball.size / 2, y: paddle.y - ball.size, vx: 0, vy: 0 };
```

## Test
`node --test games/blockbrecher/test/k23-bb-follow-paddle.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 21c437a, 54s – Die Funktion `followPaddle` in `physics.js` wurde ersetzt. Der Ball wird nun mittig über dem Schläger positioniert mit velocity 0.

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
Blockbrecher: `createState` liefert den Anfangszustand.

## Schritte
Datei: `games/blockbrecher/src/state.js` · Funktion: `createState()` · Erwartete Werte stehen in `games/blockbrecher/test/k29-bb-state.test.js` (nur lesen).
1. Ersetze in `createState` nur die Zeile `throw new Error('TODO k29');` durch:
```js
  const paddle = { x: (W - PADDLE_W) / 2, y: PADDLE_Y, w: PADDLE_W, h: PADDLE_H };
  return { paddle, ball: followPaddle({ size: BALL_SIZE }, paddle), stuck: true, bricks: createBricks(),
           score: 0, lives: LIVES, won: false, over: false };
```

## Test
`node --test games/blockbrecher/test/k29-bb-state.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit abef3ce, 46s – Ersetze die TODO-Zeile in `createState` durch die vollständige Initialisierung von paddle, ball, bricks und den Spielstatus-Werten.

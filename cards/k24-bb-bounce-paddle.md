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
Blockbrecher: Der Trefferpunkt auf dem Schläger bestimmt den Abprallwinkel.

## Schritte
Datei: `games/blockbrecher/src/physics.js` · Funktion: `bounceOffPaddle(ball, paddle)` · Erwartete Werte stehen in `games/blockbrecher/test/k24-bb-bounce-paddle.test.js` (nur lesen).
1. Ersetze in `bounceOffPaddle` nur die Zeile `throw new Error('TODO k24');` durch:
```js
  const off = clamp((ball.x + ball.size / 2 - (paddle.x + paddle.w / 2)) / (paddle.w / 2), -1, 1);
  const speed = Math.hypot(ball.vx, ball.vy);
  const a = off * Math.PI / 3;
  return { ...ball, vx: speed * Math.sin(a), vy: -speed * Math.cos(a), y: paddle.y - ball.size };
```
2. Nutze `clamp` (Karte 17). Math.sin und Math.cos rechnen im Bogenmaß.

## Test
`node --test games/blockbrecher/test/k24-bb-bounce-paddle.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 47716eb, 67s – Die Funktion `bounceOffPaddle` in `games/blockbrecher/src/physics.js` wurde durch die Implementierung ersetzt, die den Trefferpunkt relativ zur Schlägermitte nutzt und daraus den Abprallwinkel berechnet.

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
Blockbrecher: Der Schläger bewegt sich und bleibt im Feld.

## Schritte
Datei: `games/blockbrecher/src/physics.js` · Funktion: `movePaddle(paddle, dir, dt)` · Erwartete Werte stehen in `games/blockbrecher/test/k18-bb-move-paddle.test.js` (nur lesen).
1. Ersetze in `movePaddle` nur die Zeile `throw new Error('TODO k18');` durch:
```js
  return { ...paddle, x: clamp(paddle.x + dir * PADDLE_SPEED * dt, 0, W - paddle.w) };
```
2. Nutze `clamp` aus derselben Datei (Karte 17).

## Test
`node --test games/blockbrecher/test/k18-bb-move-paddle.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit e6d83c0, 56s – Die `movePaddle`-Funktion in `physics.js` wurde ersetzt – sie bewegt nun den Schläger um `dir * PADDLE_SPEED * dt` und begrenzt die Position mit `clamp` auf `[0, W - paddle.w]`.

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
Blockbrecher: Der Ball startet schräg nach oben.

## Schritte
Datei: `games/blockbrecher/src/physics.js` · Funktion: `launch(ball)` · Erwartete Werte stehen in `games/blockbrecher/test/k22-bb-launch.test.js` (nur lesen).
1. Ersetze in `launch` nur die Zeile `throw new Error('TODO k22');` durch:
```js
  return { ...ball, vx: BALL_SPEED * 0.6, vy: -BALL_SPEED * 0.8 };
```

## Test
`node --test games/blockbrecher/test/k22-bb-launch.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit e42edc5, 53s – Die Funktion `launch` in `physics.js` wurde ersetzt – sie gibt jetzt `{ ...ball, vx: BALL_SPEED * 0.6, vy: -BALL_SPEED * 0.8 }` zurück.

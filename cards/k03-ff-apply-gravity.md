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
Flatterflug: Der Vogel fällt durch die Schwerkraft.

## Schritte
Datei: `games/flatterflug/src/physics.js` · Funktion: `applyGravity(bird, dt)` · Erwartete Werte stehen in `games/flatterflug/test/k03-ff-apply-gravity.test.js` (nur lesen).
1. Ersetze in `applyGravity` nur die Zeile `throw new Error('TODO k03');` durch:
```js
  const vy = bird.vy + GRAVITY * dt;
  return { ...bird, vy, y: bird.y + vy * dt };
```

## Test
`node --test games/flatterflug/test/k03-ff-apply-gravity.test.js`

## Ergebnis
- Nacht 2026-11-27: Test rot (Exit 127): 
- Nacht 2026-11-30: Test rot (Exit 127): 
- Nacht 2026-11-30: Test rot (Exit 127): 
- Nacht 2026-12-01: getestet, Commit 6137e5e, 174s – `applyGravity` in `physics.js` ersetzt — berechnet neue vertikale Geschwindigkeit mit GRAVITY*dt und dann neue Position mit der berechneten vy.

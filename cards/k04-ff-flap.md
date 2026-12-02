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
Flatterflug: Ein Flügelschlag lässt den Vogel steigen.

## Schritte
Datei: `games/flatterflug/src/physics.js` · Funktion: `flap(bird)` · Erwartete Werte stehen in `games/flatterflug/test/k04-ff-flap.test.js` (nur lesen).
1. Ersetze in `flap` nur die Zeile `throw new Error('TODO k04');` durch:
```js
  return { ...bird, vy: FLAP };
```

## Test
`node --test games/flatterflug/test/k04-ff-flap.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 25c0401, 46s – Die Zeile `throw new Error('TODO k04');` in der Funktion `flap` wurde durch `return { ...bird, vy: FLAP };` ersetzt.

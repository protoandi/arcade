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
Flatterflug: Decke und Boden beenden den Flug.

## Schritte
Datei: `games/flatterflug/src/physics.js` · Funktion: `hitsBounds(bird)` · Erwartete Werte stehen in `games/flatterflug/test/k08-ff-hits-bounds.test.js` (nur lesen).
1. Ersetze in `hitsBounds` nur die Zeile `throw new Error('TODO k08');` durch:
```js
  return bird.y < 0 || bird.y + BIRD_SIZE > GROUND;
```

## Test
`node --test games/flatterflug/test/k08-ff-hits-bounds.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 87c5de9, 82s – Die Zeile `throw new Error('TODO k08');` in `hitsBounds` wurde durch `return bird.y < 0 || bird.y + BIRD_SIZE > GROUND;` ersetzt.

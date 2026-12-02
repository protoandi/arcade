---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 4
von: mensch
erstellt: 2026-11-27
---
## Ziel
Blockbrecher: Der Ball prallt links, rechts und oben ab.

## Schritte
Datei: `games/blockbrecher/src/physics.js` · Funktion: `bounceWalls(ball)` · Erwartete Werte stehen in `games/blockbrecher/test/k20-bb-bounce-walls.test.js` (nur lesen).
1. Ersetze in `bounceWalls` nur die Zeile `throw new Error('TODO k20');` durch:
```js
  let b = { ...ball };
  if (b.x < 0) b = { ...b, x: 0, vx: Math.abs(b.vx) };
  if (b.x + b.size > W) b = { ...b, x: W - b.size, vx: -Math.abs(b.vx) };
  if (b.y < 0) b = { ...b, y: 0, vy: Math.abs(b.vy) };
  return b;
```

## Test
`node --test games/blockbrecher/test/k20-bb-bounce-walls.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit d5dab95, 64s – Die Zeile `throw new Error('TODO k20')` in `bounceWalls` wurde durch die Implementierung mit den drei Wand-Abprall-Bedingungen (links, rechts, oben) ersetzt.

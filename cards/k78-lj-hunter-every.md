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
Labyrinth-Jagd: Die Jäger werden mit jedem Level schneller.

## Schritte
Datei: `games/labyrinth/src/game.js` · Funktion: `hunterEvery(level, scared)` · Erwartete Werte stehen in `games/labyrinth/test/k78-lj-hunter-every.test.js` (nur lesen).
1. Ersetze in `hunterEvery` nur die Zeile `throw new Error('TODO k78');` durch:
```js
  return Math.max(0.1, HUNTER_EVERY * 0.9 ** (level - 1)) * (scared ? 2 : 1);
```

## Test
`node --test games/labyrinth/test/k78-lj-hunter-every.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit fd6ca6e, 70s – Die `throw new Error('TODO k78');` Zeile in `hunterEvery` wurde durch die Formel `Math.max(0.1, HUNTER_EVERY * 0.9 ** (level - 1)) * (scared ? 2 : 1)` ersetzt.

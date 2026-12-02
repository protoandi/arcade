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
Blockbrecher: Die übrigen Steine werden gezählt.

## Schritte
Datei: `games/blockbrecher/src/bricks.js` · Funktion: `bricksLeft(bricks)` · Erwartete Werte stehen in `games/blockbrecher/test/k27-bb-bricks-left.test.js` (nur lesen).
1. Ersetze in `bricksLeft` nur die Zeile `throw new Error('TODO k27');` durch:
```js
  return bricks.filter((b) => b.alive).length;
```

## Test
`node --test games/blockbrecher/test/k27-bb-bricks-left.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit b2c0817, 112s – Die Funktion `bricksLeft` in `bricks.js` wurde von `throw new Error('TODO k27')` auf `return bricks.filter((b) => b.alive).length` ersetzt.

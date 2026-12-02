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
Blockbrecher: Die Steinmauer wird angelegt.

## Schritte
Datei: `games/blockbrecher/src/bricks.js` · Funktion: `createBricks()` · Erwartete Werte stehen in `games/blockbrecher/test/k26-bb-create-bricks.test.js` (nur lesen).
1. Ersetze in `createBricks` nur die Zeile `throw new Error('TODO k26');` durch:
```js
  const out = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      out.push({ x: BRICK_LEFT + col * (BRICK_W + BRICK_GAP), y: BRICK_TOP + row * (BRICK_H + BRICK_GAP), w: BRICK_W, h: BRICK_H, row, alive: true });
    }
  }
  return out;
```

## Test
`node --test games/blockbrecher/test/k26-bb-create-bricks.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 718fd46, 51s – Die Funktion `createBricks()` in `bricks.js` wurde implementiert. Sie erzeugt nun eine Matrix von Stein-Objekten (ROWS × COLS) mit korrekten Positionen, Maßen und dem `alive`-Flag.

---
status: getestet
projekt: arcade
prio: 2
sprint: 2
stufe: 1
schaetzung: 2
von: mensch
erstellt: 2026-12-02
---
## Ziel
Tropfenfang: Der Startzustand hat Eimer, Punkte, Leben und Zähler.

## Schritte
Datei: `games/tropfenfang/src/state.js` · Funktion: `createState()` · Erwartete Werte stehen in `games/tropfenfang/test/k102-tf-create-state.test.js` (nur lesen).
1. Ersetze in `createState` nur die Zeile `throw new Error('TODO k102');` durch:
```js
  return { bucket: { x: (W - BUCKET_W) / 2 }, drops: [], score: 0, lives: LIVES, caught: 0, timer: 0, over: false };
```

## Test
`node --test games/tropfenfang/test/k102-tf-create-state.test.js`

## Ergebnis
- Nacht 2026-12-03: Stufe 1, Test rot (Exit 1): SyntaxError: The requested module './config.js' does not provide an export named 'BUCKET_H'
- Nacht 2026-12-04: Stufe 1, Test rot (Exit 1): SyntaxError: The requested module './config.js' does not provide an export named 'BUCKET_SPEED'
- Nacht 2026-12-04: Stufe 1, Test rot (Exit 1): SyntaxError: The requested module './config.js' does not provide an export named 'BUCKET_Y'
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi

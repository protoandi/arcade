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
Tropfenfang: Werte werden auf einen Bereich begrenzt.

## Schritte
Datei: `games/tropfenfang/src/physics.js` · Funktion: `clamp(v, lo, hi)` · Erwartete Werte stehen in `games/tropfenfang/test/k92-tf-clamp.test.js` (nur lesen).
1. Ersetze in `clamp` nur die Zeile `throw new Error('TODO k92');` durch:
```js
  return Math.min(hi, Math.max(lo, v));
```

## Test
`node --test games/tropfenfang/test/k92-tf-clamp.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi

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
Blockbrecher: `clamp` begrenzt eine Zahl auf einen Bereich.

## Schritte
Datei: `games/blockbrecher/src/physics.js` · Funktion: `clamp(v, min, max)` · Erwartete Werte stehen in `games/blockbrecher/test/k17-bb-clamp.test.js` (nur lesen).
1. Ersetze in `clamp` nur die Zeile `throw new Error('TODO k17');` durch:
```js
  return Math.min(max, Math.max(min, v));
```

## Test
`node --test games/blockbrecher/test/k17-bb-clamp.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 3d5b43b, 47s – Die Funktion `clamp` in `games/blockbrecher/src/physics.js` wurde durch `return Math.min(max, Math.max(min, v));` ersetzt. Sie begrenzt nun den Wert `v` auf den Bereich `[min, max]`.

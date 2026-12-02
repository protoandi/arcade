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
Tipp-Maulwurf: Wörter lassen sich nach Länge auswählen.

## Schritte
Datei: `games/tipp-maulwurf/src/words.js` · Funktion: `wordsBetween(min, max)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k38-tm-words-between.test.js` (nur lesen).
1. Ersetze in `wordsBetween` nur die Zeile `throw new Error('TODO k38');` durch:
```js
  return WORDS.filter((w) => w.length >= min && w.length <= max);
```

## Test
`node --test games/tipp-maulwurf/test/k38-tm-words-between.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 035c5d2, 41s – Die Zeile `throw new Error('TODO k38');` in `wordsBetween` wurde durch `return WORDS.filter((w) => w.length >= min && w.length <= max);` ersetzt. Die Funktion filtert nun die WORDS-Liste nach der Länge.

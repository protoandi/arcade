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
Tipp-Maulwurf: Punkte hängen von Wortlänge, Level und Serie ab.

## Schritte
Datei: `games/tipp-maulwurf/src/typing.js` · Funktion: `scoreFor(word, lvl, streak)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k48-tm-score-for.test.js` (nur lesen).
1. Ersetze in `scoreFor` nur die Zeile `throw new Error('TODO k48');` durch:
```js
  return word.length * lvl * (1 + Math.floor(streak / 5));
```

## Test
`node --test games/tipp-maulwurf/test/k48-tm-score-for.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit fca7beb, 48s – Die Funktion `scoreFor` in `typing.js` wurde durch `word.length * lvl * (1 + Math.floor(streak / 5))` ersetzt.

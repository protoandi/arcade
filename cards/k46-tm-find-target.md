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
Tipp-Maulwurf: Der erste Buchstabe wählt den Maulwurf aus.

## Schritte
Datei: `games/tipp-maulwurf/src/typing.js` · Funktion: `findTarget(moles, ch)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k46-tm-find-target.test.js` (nur lesen).
1. Ersetze in `findTarget` nur die Zeile `throw new Error('TODO k46');` durch:
```js
  const m = moles.find((x) => x.word[0] === ch);
  return m ? m.hole : -1;
```

## Test
`node --test games/tipp-maulwurf/test/k46-tm-find-target.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 63f35d7, 44s – In der Funktion `findTarget` in `games/tipp-maulwurf/src/typing.js` wurde die TODO-Zeile durch die Suche nach dem ersten Maulwurf ersetzt, dessen Wort mit dem gegebenen Buchstaben beginnt. Die Funktion gibt nun das Loch des passenden Maulwurfs zurück oder -1, wenn keiner passt.

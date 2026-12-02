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
Tipp-Maulwurf: Die Zeit je Wort hängt von Länge und Level ab.

## Schritte
Datei: `games/tipp-maulwurf/src/level.js` · Funktion: `timeFor(word, p)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k41-tm-time-for.test.js` (nur lesen).
1. Ersetze in `timeFor` nur die Zeile `throw new Error('TODO k41');` durch:
```js
  return REACTION + word.length * p.secPerChar;
```

## Test
`node --test games/tipp-maulwurf/test/k41-tm-time-for.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 40cf8a1, 36s – In `timeFor` wurde die Zeile mit `throw new Error('TODO k41');` durch `return REACTION + word.length * p.secPerChar;` ersetzt.

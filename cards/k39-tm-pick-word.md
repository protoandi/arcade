---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 3
von: mensch
erstellt: 2026-11-27
---
## Ziel
Tipp-Maulwurf: Ein neues Wort wird zufällig gewählt, ohne doppelten Anfangsbuchstaben.

## Schritte
Datei: `games/tipp-maulwurf/src/words.js` · Funktion: `pickWord(rand, min, max, taken)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k39-tm-pick-word.test.js` (nur lesen).
1. Ersetze in `pickWord` nur die Zeile `throw new Error('TODO k39');` durch:
```js
  const firsts = taken.map((t) => t[0]);
  const list = wordsBetween(min, max).filter((w) => !firsts.includes(w[0]));
  return list[Math.floor(rand() * list.length)];
```
2. Nutze `wordsBetween` aus derselben Datei (Karte 38).

## Test
`node --test games/tipp-maulwurf/test/k39-tm-pick-word.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 93da3e2, 56s – Die Zeile `throw new Error('TODO k39');` in `pickWord` wurde durch die Implementierung ersetzt, die die Anfangsbuchstaben von `taken` sammelt, die Wortliste nach passenden Anfangsbuchstaben filtert und ein zufälliges Wort daraus zurückgibt.

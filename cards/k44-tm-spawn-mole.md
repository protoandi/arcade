---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 5
von: mensch
erstellt: 2026-11-27
---
## Ziel
Tipp-Maulwurf: Ein Maulwurf mit Wort taucht in einem freien Loch auf.

## Schritte
Datei: `games/tipp-maulwurf/src/moles.js` · Funktion: `spawnMole(moles, rand, p)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k44-tm-spawn-mole.test.js` (nur lesen).
1. Ersetze in `spawnMole` nur die Zeile `throw new Error('TODO k44');` durch:
```js
  if (moles.length >= p.maxMoles) return moles;
  const free = freeHoles(moles);
  const hole = free[Math.floor(rand() * free.length)];
  const word = pickWord(rand, p.minLen, p.maxLen, moles.map((m) => m.word));
  const t = timeFor(word, p);
  return [...moles, { hole, word, typed: '', time: t, left: t }];
```
2. Nutze `freeHoles` (Karte 43), `pickWord` aus words.js (Karte 39) und `timeFor` aus level.js (Karte 41).

## Test
`node --test games/tipp-maulwurf/test/k44-tm-spawn-mole.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 2564eea, 90s – Die `spawnMole`-Funktion wurde ersetzt – sie prüft `maxMoles`, wählt ein freies Loch, generiert ein passendes Wort und gibt einen neuen Maulwurf zurück.

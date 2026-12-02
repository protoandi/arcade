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
Tipp-Maulwurf: Ein getippter Buchstabe wird geprüft.

## Schritte
Datei: `games/tipp-maulwurf/src/typing.js` · Funktion: `addChar(mole, ch, mode)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k47-tm-add-char.test.js` (nur lesen).
1. Ersetze in `addChar` nur die Zeile `throw new Error('TODO k47');` durch:
```js
  const ok = mole.word.startsWith(mole.typed + ch);
  if (!ok && mode === 'arcade') return { mole: null, ok: false };
  return { mole: { ...mole, typed: mole.typed + ch }, ok };
```

## Test
`node --test games/tipp-maulwurf/test/k47-tm-add-char.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit ff379c6, 53s – Die Funktion `addChar` in `games/tipp-maulwurf/src/typing.js` wurde durch den in der Karte angegebenen Code ersetzt.

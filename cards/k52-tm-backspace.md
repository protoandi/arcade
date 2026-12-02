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
Tipp-Maulwurf: Im Übungsmodus lassen sich Fehler mit der Rücktaste korrigieren.

## Schritte
Datei: `games/tipp-maulwurf/src/typing.js` · Funktion: `backspace(state)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k52-tm-backspace.test.js` (nur lesen).
1. Ersetze in `backspace` nur die Zeile `throw new Error('TODO k52');` durch:
```js
  if (state.mode !== 'uebung' || state.target < 0) return state;
  const moles = state.moles.map((m) => (m.hole === state.target ? { ...m, typed: m.typed.slice(0, -1) } : m));
  const m = moles.find((x) => x.hole === state.target);
  return { ...state, moles, target: m.typed === '' ? -1 : state.target };
```

## Test
`node --test games/tipp-maulwurf/test/k52-tm-backspace.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit d423102, 65s – Die `backspace`-Funktion in `games/tipp-maulwurf/src/typing.js` wurde implementiert. Sie löscht im Übungsmodus den letzten Buchstaben des aktiven Maulwurfs und setzt das Ziel auf -1, wenn nichts mehr getippt ist.

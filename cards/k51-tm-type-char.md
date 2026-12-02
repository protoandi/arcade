---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 6
von: mensch
erstellt: 2026-11-27
---
## Ziel
Tipp-Maulwurf: Getippte Buchstaben treffen, verfehlen oder vervollständigen Wörter.

## Schritte
Datei: `games/tipp-maulwurf/src/typing.js` · Funktion: `typeChar(state, ch)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k51-tm-type-char.test.js` (nur lesen).
1. Ersetze in `typeChar` nur die Zeile `throw new Error('TODO k51');` durch:
```js
  if (state.over) return state;
  const hole = state.target >= 0 ? state.target : findTarget(state.moles, ch);
  if (hole < 0) return { ...state, errors: state.errors + 1, streak: 0 };
  const r = addChar(state.moles.find((m) => m.hole === hole), ch, state.mode);
  const s = { ...state, errors: state.errors + (r.ok ? 0 : 1), chars: state.chars + (r.ok ? 1 : 0), streak: r.ok ? state.streak : 0 };
  if (!r.mole) return missMole(s, hole);
  const moles = s.moles.map((m) => (m.hole === hole ? r.mole : m));
  if (r.mole.typed === r.mole.word) return completeWord({ ...s, moles }, hole);
  return { ...s, moles, target: hole };
```
2. Nutze `findTarget`, `addChar`, `missMole`, `completeWord` aus derselben Datei (Karten 46–50).

## Test
`node --test games/tipp-maulwurf/test/k51-tm-type-char.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 76378c5, 121s – Die Funktion `typeChar` in `games/tipp-maulwurf/src/typing.js` wurde implementiert. Sie prüft Spielende, findet das Ziel-Loch, verarbeitet den Buchstaben mit `addChar`, aktualisiert Fehler/Chars/Serie, entfernt vertippte Maulwürfe mit `missMole` und beendet Wörter mit `completeWord`.

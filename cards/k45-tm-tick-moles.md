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
Tipp-Maulwurf: Die Zeit der Maulwürfe läuft ab.

## Schritte
Datei: `games/tipp-maulwurf/src/moles.js` · Funktion: `tickMoles(moles, dt)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k45-tm-tick-moles.test.js` (nur lesen).
1. Ersetze in `tickMoles` nur die Zeile `throw new Error('TODO k45');` durch:
```js
  const next = moles.map((m) => ({ ...m, left: m.left - dt }));
  return { moles: next.filter((m) => m.left > 0), expired: next.filter((m) => m.left <= 0).map((m) => m.hole) };
```

## Test
`node --test games/tipp-maulwurf/test/k45-tm-tick-moles.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit d084912, 55s – In `tickMoles` wurde die TODO-Zeile durch die Implementierung ersetzt, die die Zeit aller Maulwürfe verringert und abgelaufene Maulwürfe separiert.

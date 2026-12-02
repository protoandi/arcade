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
Tipp-Maulwurf: Ein Spielschritt lässt Maulwürfe ablaufen und neue auftauchen.

## Schritte
Datei: `games/tipp-maulwurf/src/game.js` · Funktion: `step(state, dt, rand)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k54-tm-step.test.js` (nur lesen).
1. Ersetze in `step` nur die Zeile `throw new Error('TODO k54');` durch:
```js
  if (state.over) return state;
  const p = levelParams(state.stufe, state.level);
  const t = tickMoles(state.moles, dt);
  let s = { ...state, moles: t.moles, time: state.time + dt, spawnIn: state.spawnIn - dt };
  for (const h of t.expired) s = missMole(s, h);
  if (!s.over && s.spawnIn <= 0) s = { ...s, moles: spawnMole(s.moles, rand, p), spawnIn: SPAWN_GAP };
  return s;
```
2. Nutze `levelParams` (Karte 40), `tickMoles`/`spawnMole` (Karten 44–45) und `missMole` (Karte 49).

## Test
`node --test games/tipp-maulwurf/test/k54-tm-step.test.js`

## Ergebnis
- Nacht 2026-12-01: Zeitlimit 900s überschritten
- Nacht 2026-12-01: getestet, Commit e289e88, 95s – Die `step`-Funktion in `games/tipp-maulwurf/src/game.js` wurde durch die geforderte Implementierung ersetzt, die abgelaufene Maulwürfe verarbeitet und neue auftauchen lässt.

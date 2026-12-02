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
Flatterflug: Passierte Röhren werden gezählt.

## Schritte
Datei: `games/flatterflug/src/physics.js` · Funktion: `countPassed(pipes)` · Erwartete Werte stehen in `games/flatterflug/test/k09-ff-count-passed.test.js` (nur lesen).
1. Ersetze in `countPassed` nur die Zeile `throw new Error('TODO k09');` durch:
```js
  let gained = 0;
  const out = pipes.map((p) => {
    if (!p.passed && p.x + PIPE_W < BIRD_X) { gained++; return { ...p, passed: true }; }
    return p;
  });
  return { pipes: out, gained };
```

## Test
`node --test games/flatterflug/test/k09-ff-count-passed.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit a3176a1, 58s – Die Funktion `countPassed` in `games/flatterflug/src/physics.js` wurde implementiert. Sie markiert Röhren als `passed: true`, wenn sie den Vogel hinter sich lassen, und zählt die neu passierten.

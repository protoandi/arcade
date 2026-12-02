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
Blockbrecher: Gedrückte Tasten ergeben eine Richtung.

## Schritte
Datei: `games/blockbrecher/src/input.js` · Funktion: `pressedToDir(pressed)` · Erwartete Werte stehen in `games/blockbrecher/test/k30-bb-pressed-to-dir.test.js` (nur lesen).
1. Ersetze in `pressedToDir` nur die Zeile `throw new Error('TODO k30');` durch:
```js
  const left = pressed.has('ArrowLeft') || pressed.has('a');
  const right = pressed.has('ArrowRight') || pressed.has('d');
  return (right ? 1 : 0) - (left ? 1 : 0);
```

## Test
`node --test games/blockbrecher/test/k30-bb-pressed-to-dir.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit d7b6eb7, 40s – In `pressedToDir` wurde die TODO-Zeile durch die Implementierung ersetzt, die Pfeiltasten und WASD-Steuerung auswertet und -1, 0 oder 1 zurückgibt.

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
Labyrinth-Jagd: Tasten werden Richtungen zugeordnet.

## Schritte
Datei: `games/labyrinth/src/actors.js` · Funktion: `keyToDir(key)` · Erwartete Werte stehen in `games/labyrinth/test/k71-lj-key-to-dir.test.js` (nur lesen).
1. Ersetze in `keyToDir` nur die Zeile `throw new Error('TODO k71');` durch:
```js
  const map = { ArrowUp: 'up', w: 'up', ArrowDown: 'down', s: 'down', ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right' };
  return map[key] ?? null;
```

## Test
`node --test games/labyrinth/test/k71-lj-key-to-dir.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 52ec34c, 41s – In `keyToDir` wurde die TODO-Zeile durch eine Kartendefinition ersetzt, die WASD- und Pfeiltasten auf die vier Himmelsrichtungen abbildet und null für unbekannte Tasten zurückgibt.

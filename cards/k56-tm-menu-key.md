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
Tipp-Maulwurf: Im Menü werden Stufe und Modus gewählt.

## Schritte
Datei: `games/tipp-maulwurf/src/game.js` · Funktion: `menuKey(menu, key)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k56-tm-menu-key.test.js` (nur lesen).
1. Ersetze in `menuKey` nur die Zeile `throw new Error('TODO k56');` durch:
```js
  if ('12345'.includes(key) && key.length === 1) return { ...menu, stufe: Number(key) };
  if (key === 'ArrowUp') return { ...menu, stufe: Math.min(5, menu.stufe + 1) };
  if (key === 'ArrowDown') return { ...menu, stufe: Math.max(1, menu.stufe - 1) };
  if (key === 'ArrowLeft' || key === 'ArrowRight') return { ...menu, mode: menu.mode === 'arcade' ? 'uebung' : 'arcade' };
  return menu;
```

## Test
`node --test games/tipp-maulwurf/test/k56-tm-menu-key.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit a521ede, 66s – Die `menuKey`-Funktion wurde ersetzt und unterstützt nun die Auswahl der Stufe über Tasten 1-5 und Pfeiltasten sowie den Moduswechsel mit Pfeil links/rechts.

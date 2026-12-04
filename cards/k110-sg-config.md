---
status: offen
projekt: arcade
prio: 2
sprint: 3
stufe: 1
schaetzung: 2
von: mensch
erstellt: 2026-12-04
---
## Ziel
Schlange: Die Spielwerte in `config.js` sind gesetzt.

## Schritte
Datei: `games/schlange/src/config.js` (ganze Datei) · Erwartete Werte stehen in `games/schlange/test/k110-sg-config.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```js
// config.js – feste Werte für Schlange (Raster in Feldern, Zeiten in Sekunden). Keine Abhängigkeiten.
export const COLS = 16;
export const ROWS = 16;
export const CELL = 30;
export const W = 480;
export const H = 480;
export const STEP_BASE = 0.18;
export const STEP_MIN = 0.07;
export const STEP_FASTER = 0.01;
export const START_LEN = 3;

```

## Test
`node --test games/schlange/test/k110-sg-config.test.js`

## Ergebnis
-

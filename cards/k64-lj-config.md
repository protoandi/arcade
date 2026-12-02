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
Labyrinth-Jagd: Die Spielwerte in `config.js` sind gesetzt.

## Schritte
Datei: `games/labyrinth/src/config.js` (ganze Datei) · Erwartete Werte stehen in `games/labyrinth/test/k64-lj-config.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```js
// config.js – feste Werte für Labyrinth-Jagd (Kacheln, Pixel, Sekunden je Schritt). Keine Abhängigkeiten.
export const TILE = 28;
export const COLS = 21;
export const ROWS = 16;
export const HUD = 40;
export const W = 588;
export const H = 488;
export const PLAYER_EVERY = 0.16;
export const HUNTER_EVERY = 0.22;
export const SCARED_TIME = 6;
export const LIVES = 3;
export const DIRS = { up: [0, -1], left: [-1, 0], down: [0, 1], right: [1, 0] };

```

## Test
`node --test games/labyrinth/test/k64-lj-config.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit c4f485a, 54s – Die Datei `games/labyrinth/src/config.js` wurde vollständig mit den geforderten Konstanten erstellt.

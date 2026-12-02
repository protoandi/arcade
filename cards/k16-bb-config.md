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
Blockbrecher: Die Spielwerte in `config.js` sind gesetzt.

## Schritte
Datei: `games/blockbrecher/src/config.js` (ganze Datei) · Erwartete Werte stehen in `games/blockbrecher/test/k16-bb-config.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```js
// config.js – feste Werte für Blockbrecher (Pixel, Pixel pro Sekunde). Keine Abhängigkeiten.
export const W = 640;
export const H = 480;
export const PADDLE_W = 90;
export const PADDLE_H = 12;
export const PADDLE_Y = 440;
export const PADDLE_SPEED = 500;
export const BALL_SIZE = 8;
export const BALL_SPEED = 320;
export const ROWS = 6;
export const COLS = 10;
export const BRICK_W = 58;
export const BRICK_H = 18;
export const BRICK_GAP = 4;
export const BRICK_TOP = 60;
export const BRICK_LEFT = 12;
export const LIVES = 3;

```

## Test
`node --test games/blockbrecher/test/k16-bb-config.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit b1c8bb9, 64s – Die Datei `games/blockbrecher/src/config.js` wurde vollständig mit allen 16 exportierten Spielwerten (W, H, PADDLE_*, BALL_*, ROWS, COLS, BRICK_*, LIVES) überschrieben.

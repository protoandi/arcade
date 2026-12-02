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
Flatterflug: Die Spielwerte in `config.js` sind gesetzt.

## Schritte
Datei: `games/flatterflug/src/config.js` (ganze Datei) · Erwartete Werte stehen in `games/flatterflug/test/k01-ff-config.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```js
// config.js – feste Werte für Flatterflug (Pixel, Sekunden, Pixel pro Sekunde). Keine Abhängigkeiten.
export const W = 480;
export const H = 640;
export const GROUND = 600;
export const GRAVITY = 1500;
export const FLAP = -450;
export const BIRD_X = 120;
export const BIRD_SIZE = 24;
export const PIPE_W = 70;
export const GAP = 170;
export const PIPE_SPEED = 180;
export const PIPE_EVERY = 1.5;
export const MARGIN = 60;

```

## Test
`node --test games/flatterflug/test/k01-ff-config.test.js`

## Ergebnis
- Nacht 2026-11-27: Test rot (Exit 127): 
- Nacht 2026-11-30: Test rot (Exit 127): 
- Nacht 2026-11-30: Test rot (Exit 127): 
- Nacht 2026-12-01: Zeitlimit 420s überschritten
- Nacht 2026-12-01: getestet, Commit 845c552, 82s – Die Datei `games/flatterflug/src/config.js` wurde mit allen 12 erwarteten Spielwerten (W, H, GROUND, GRAVITY, FLAP, BIRD_X, BIRD_SIZE, PIPE_W, GAP, PIPE_SPEED, PIPE_EVERY, MARGIN) angelegt und entspricht exakt dem Inhalt des Tests.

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
Tipp-Maulwurf: Die Spielwerte in `config.js` sind gesetzt.

## Schritte
Datei: `games/tipp-maulwurf/src/config.js` (ganze Datei) · Erwartete Werte stehen in `games/tipp-maulwurf/test/k37-tm-config.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```js
// config.js – feste Werte für Tipp-Maulwurf (Pixel, Sekunden). Keine Abhängigkeiten.
export const W = 800;
export const H = 600;
export const HOLE_W = 180;
export const HOLE_H = 120;
export const GAP_X = 40;
export const GAP_Y = 40;
export const FIELD_X = 90;
export const FIELD_Y = 110;
export const LIVES = 5;
export const WORDS_PER_LEVEL = 10;
export const SPAWN_GAP = 0.8;
export const REACTION = 1;

```

## Test
`node --test games/tipp-maulwurf/test/k37-tm-config.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 618a0b2, 64s – Die Datei `games/tipp-maulwurf/src/config.js` wurde vollständig mit allen 12 exportierten Konstanten überschrieben (W=800, H=600, HOLE_W=180, HOLE_H=120, GAP_X=40, GAP_Y=40, FIELD_X=90, FIELD_Y=110, LIVES=5, WORDS_PER_LEVEL=10, SPAWN_GAP=0.8, REACTION=1).

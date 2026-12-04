---
status: getestet
projekt: arcade
prio: 2
sprint: 2
stufe: 1
schaetzung: 2
von: mensch
erstellt: 2026-12-02
---
## Ziel
Tropfenfang: Die Spielwerte in `config.js` sind gesetzt.

## Schritte
Datei: `games/tropfenfang/src/config.js` (ganze Datei) · Erwartete Werte stehen in `games/tropfenfang/test/k91-tf-config.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```js
// config.js – feste Werte für Tropfenfang (Pixel, Sekunden, Pixel pro Sekunde). Keine Abhängigkeiten.
export const W = 480;
export const H = 640;
export const BUCKET_W = 80;
export const BUCKET_H = 16;
export const BUCKET_Y = 590;
export const BUCKET_SPEED = 380;
export const DROP_R = 10;
export const FALL_BASE = 140;
export const FALL_STEP = 20;
export const SPAWN_BASE = 1.0;
export const SPAWN_STEP = 0.08;
export const SPAWN_MIN = 0.35;
export const LIVES = 3;
export const PER_LEVEL = 8;
export const POISON_CHANCE = 0.15;
export const GOLD_CHANCE = 0.10;
export const GOLD_POINTS = 5;

```

## Test
`node --test games/tropfenfang/test/k91-tf-config.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi

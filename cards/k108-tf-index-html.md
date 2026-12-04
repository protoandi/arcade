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
Tropfenfang: Die Seite `index.html` lädt Tropfenfang.

## Schritte
Datei: `games/tropfenfang/index.html` (ganze Datei) · Erwartete Werte stehen in `games/tropfenfang/test/k108-tf-index-html.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```html
<!-- index.html – Seite für Tropfenfang: Canvas 480×640, lädt src/main.js als Modul. Stil aus ../../arcade.css -->
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tropfenfang – Arcade</title>
  <link rel="stylesheet" href="../../arcade.css">
</head>
<body>
  <a class="zurueck" href="../../index.html">← Arcade</a>
  <canvas id="spiel" width="480" height="640"></canvas>
  <p class="hilfe">Pfeiltasten oder A/D, am Handy den Finger ziehen. Wasser und Gold fangen, Gift ausweichen.</p>
  <script type="module" src="src/main.js"></script>
</body>
</html>

```

## Test
`node --test games/tropfenfang/test/k108-tf-index-html.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi

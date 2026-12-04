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
Schlange: Die Seite `index.html` lädt Schlange.

## Schritte
Datei: `games/schlange/index.html` (ganze Datei) · Erwartete Werte stehen in `games/schlange/test/k122-sg-index-html.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```html
<!-- index.html – Seite für Schlange: Canvas 480×480, lädt src/main.js als Modul. Stil aus ../../arcade.css -->
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Schlange – Arcade</title>
  <link rel="stylesheet" href="../../arcade.css">
</head>
<body>
  <a class="zurueck" href="../../index.html">← Arcade</a>
  <canvas id="spiel" width="480" height="480"></canvas>
  <p class="hilfe">Pfeiltasten oder WASD. Futter fressen, Wänden und dem eigenen Schwanz ausweichen.</p>
  <script type="module" src="src/main.js"></script>
</body>
</html>

```

## Test
`node --test games/schlange/test/k122-sg-index-html.test.js`

## Ergebnis
-

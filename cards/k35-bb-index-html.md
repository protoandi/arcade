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
Blockbrecher: Die Seite `index.html` lädt Blockbrecher.

## Schritte
Datei: `games/blockbrecher/index.html` (ganze Datei) · Erwartete Werte stehen in `games/blockbrecher/test/k35-bb-index-html.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```html
<!-- index.html – Seite für Blockbrecher: Canvas 640×480, lädt src/main.js als Modul. Stil aus ../../arcade.css -->
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Blockbrecher – Arcade</title>
  <link rel="stylesheet" href="../../arcade.css">
</head>
<body>
  <a class="zurueck" href="../../index.html">← Arcade</a>
  <canvas id="spiel" width="640" height="480"></canvas>
  <p class="hilfe">← → oder A/D bewegen · Leertaste = Abschuss</p>
  <script type="module" src="src/main.js"></script>
</body>
</html>

```

## Test
`node --test games/blockbrecher/test/k35-bb-index-html.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 96511bd, 65s – Die Datei `games/blockbrecher/index.html` wurde neu angelegt mit exakt dem in der Karte geforderten HTML-Inhalt: Canvas 640×480, arcade.css-Stylesheet, Zurück-Link, Hilfetext und Modul-Script-Tag für `src/main.js`.

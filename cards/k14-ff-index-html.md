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
Flatterflug: Die Seite `index.html` lädt Flatterflug.

## Schritte
Datei: `games/flatterflug/index.html` (ganze Datei) · Erwartete Werte stehen in `games/flatterflug/test/k14-ff-index-html.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```html
<!-- index.html – Seite für Flatterflug: Canvas 480×640, lädt src/main.js als Modul. Stil aus ../../arcade.css -->
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Flatterflug – Arcade</title>
  <link rel="stylesheet" href="../../arcade.css">
</head>
<body>
  <a class="zurueck" href="../../index.html">← Arcade</a>
  <canvas id="spiel" width="480" height="640"></canvas>
  <p class="hilfe">Leertaste, Pfeil hoch oder Klick = flattern</p>
  <script type="module" src="src/main.js"></script>
</body>
</html>

```

## Test
`node --test games/flatterflug/test/k14-ff-index-html.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit f53735e, 80s – Die Datei `games/flatterflug/index.html` wurde neu angelegt mit der korrekten Struktur: Canvas 480×640, Verknüpfung zu `../../arcade.css`, Zurück-Link zum Arcade-Hauptmenü und dem Modul-Script `src/main.js`.

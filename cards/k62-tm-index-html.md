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
Tipp-Maulwurf: Die Seite `index.html` lädt Tipp-Maulwurf.

## Schritte
Datei: `games/tipp-maulwurf/index.html` (ganze Datei) · Erwartete Werte stehen in `games/tipp-maulwurf/test/k62-tm-index-html.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```html
<!-- index.html – Seite für Tipp-Maulwurf: Canvas 800×600, lädt src/main.js als Modul. Stil aus ../../arcade.css -->
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Tipp-Maulwurf – Arcade</title>
  <link rel="stylesheet" href="../../arcade.css">
</head>
<body>
  <a class="zurueck" href="../../index.html">← Arcade</a>
  <canvas id="spiel" width="800" height="600"></canvas>
  <p class="hilfe">Tippe das Wort am Maulwurf · Rücktaste korrigiert (Übung) · Esc beendet</p>
  <script type="module" src="src/main.js"></script>
</body>
</html>

```

## Test
`node --test games/tipp-maulwurf/test/k62-tm-index-html.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 7811e28, 58s – Die Datei `games/tipp-maulwurf/index.html` wurde vollständig mit dem geforderten Inhalt neu angelegt. Sie enthält den Canvas 800×600, lädt `src/main.js` als Modul und verweist auf `../../arcade.css`.

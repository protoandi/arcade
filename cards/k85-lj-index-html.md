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
Labyrinth-Jagd: Die Seite `index.html` lädt Labyrinth-Jagd.

## Schritte
Datei: `games/labyrinth/index.html` (ganze Datei) · Erwartete Werte stehen in `games/labyrinth/test/k85-lj-index-html.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```html
<!-- index.html – Seite für Labyrinth-Jagd: Canvas 588×488, lädt src/main.js als Modul. Stil aus ../../arcade.css -->
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Labyrinth-Jagd – Arcade</title>
  <link rel="stylesheet" href="../../arcade.css">
</head>
<body>
  <a class="zurueck" href="../../index.html">← Arcade</a>
  <canvas id="spiel" width="588" height="488"></canvas>
  <p class="hilfe">Pfeile oder WASD · Kraftpille macht die Jäger essbar · Leertaste = neu / weiter</p>
  <script type="module" src="src/main.js"></script>
</body>
</html>

```

## Test
`node --test games/labyrinth/test/k85-lj-index-html.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit c59c49a, 48s – Die Datei `games/labyrinth/index.html` wurde mit dem vollständigen HTML-Inhalt für Labyrinth-Jagd erstellt. Sie enthält einen Canvas 588×488, lädt arcade.css als Stylesheet und main.js als Modul.

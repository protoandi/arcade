# Karten

<!-- Zweck: Format der Aufgabenkarten. Eine Karte = eine Markdown-Datei kNN-<kürzel>-<titel>.md, genau ein Test, ein Commit. -->

Die Karten in diesem Ordner sind eine Momentaufnahme der Aufgabenliste der Maintainer. Maßgeblich für „erfüllt“ ist der Test der Karte, nicht der Status.

## Format
````markdown
---
status: offen
projekt: arcade
prio: 2
sprint: 1
stufe: 2
schaetzung: 3
von: mensch
erstellt: 2026-12-01
---
## Ziel
Ein Satz: was danach anders ist (wird zur Commit-Nachricht).

## Schritte
Datei: `games/<spiel>/src/<datei>.js` · Funktion: `<name>` · Erwartete Werte stehen im Test (nur lesen).
1. Konkreter Schritt mit Formel oder Rückgabewert.

## Test
`node --test games/<spiel>/test/kNN-<titel>.test.js`

## Ergebnis
-
````

## Stufe
`stufe` sagt, wie viel die Karte vorgibt: **1** fertiger Code, **2** Regeln in Worten, **3** nur Ziel, Signatur und Test. Bei Stufe 3 liest du den Test und leitest die Regel selbst ab. Ältere Karten ohne Feld sind Stufe 1. Ausführlich: [CONTRIBUTING.md](../CONTRIBUTING.md), Abschnitt „Stufen“.

## Status
`vorschlag → offen → in-arbeit → erledigt → getestet → abgenommen`

| Status | Bedeutung |
|---|---|
| `vorschlag` | Idee, noch keine fertige Karte |
| `offen` | bereit zur Umsetzung |
| `in-arbeit` | jemand arbeitet daran (Issue) |
| `erledigt`, `getestet` | umgesetzt, Test grün (`npm run check` erzwingt das) |
| `abgenommen` | nur die Maintainer setzen das |

## Neue Karte schreiben
- 1 bis 6 nummerierte Schritte, Abhängigkeiten beim Namen nennen („nutze `clamp` aus `physics.js`“).
- Gemeinsame Werte in `config.js`, Verdrahtung (`step`, `main`) zuletzt.
- Keine Begründungen oder Gesamtspezifikation in der Karte.
- Der Test muss ohne die Umsetzung rot und mit einer Referenzumsetzung grün sein.

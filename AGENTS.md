# AGENTS.md – Einstieg für KI-Agenten und Menschen

<!-- Zweck: kurze, vollständige Anleitung zum Mitbauen, für jeden Agenten (Claude Code, Codex, Pi, Qwen u. a.). Vertiefung: CONTRIBUTING.md, docs/. -->

Arcade-Spiele im Browser: Canvas, ES-Module, keine Laufzeit-Abhängigkeiten, kein Build. Spiele liegen in `games/<name>/`, jede Aufgabe ist eine **Karte** in `cards/`.

## In 5 Schritten zur Änderung
1. `npm run next` zeigt die nächsten offenen Karten (Ziel, Testbefehl). Vorher ein Issue „Karte übernehmen“ anlegen, damit niemand doppelt arbeitet.
2. Karte lesen (`cards/kNN-*.md`), den Test lesen (nur lesen, nie ändern).
3. Genau das umsetzen, was unter „Schritte“ steht: eine Funktion oder Datei.
4. Test der Karte ausführen (Befehl steht in der Karte), danach `npm test` und `npm run check`.
5. Eigener Branch, Commit-Nachricht `kNN: <Ziel der Karte>`, Pull Request. Der Status der Karte ändert sich erst beim Zusammenführen.

## Stufen der Karten
Das Feld `stufe` in der Karte sagt, wie viel vorgegeben ist: **1** fertiger Code (abschreiben), **2** Regeln in Worten (umsetzen), **3** nur Ziel, Signatur und Test (selbst ableiten). Bei Stufe 2 und 3 schreibst du den Code selbst: Test lesen, Regel verstehen, minimal umsetzen. Ziel des Projekts ist, dass lokale Modelle das können, nicht nur abtippen.

## Harte Regeln
- Nie unter `test/` ändern. Ist ein Test nicht erfüllbar: nicht tricksen (keine Sonderfälle für Testwerte), sondern ein Issue mit Begründung eröffnen.
- Eine Karte = ein Test = ein Commit. Keine Nebenbei-Umbauten.
- Jede neue Datei beginnt mit einem Info-Kopf (Zweck, Ein-/Ausgaben, Abhängigkeiten).
- Spiellogik rein und ohne DOM: `step(state, input, dt)`. Zeichnen nur in `render.js`. Zufall nur über den gesäten Generator, Zeit nur über `dt`.
- Farben und Größen nur über die Variablen in `arcade.css` ([Designsystem](docs/Designsystem.md)).
- Keine neue Abhängigkeit ohne Eintrag in `docs/Entscheidungen.md` (Nummer „Nr. ?“).
- Öffentliches Repo: keine Schlüssel, Passwörter, persönlichen Daten oder lokalen Pfade.

## Befehle
| Befehl | Wirkung |
|---|---|
| `npm test` | alle Tests (offene Karten sind rot, das ist gewollt) |
| `npm run check` | je Karte Test ausführen und mit dem Status vergleichen; Exit 1 bei Widerspruch |
| `npm run next` | nächste offene Karten anzeigen (`npm run next -- 10` für mehr) |
| `python3 -m http.server` | Spiele ansehen: http://localhost:8000 |

## Wo steht was
| Pfad | Inhalt |
|---|---|
| `cards/` | Aufgaben, eine Markdown-Datei je Karte ([Format](cards/README.md)) |
| `games/<name>/src`, `test` | Spielcode und vorgegebene Tests (`kNN-*.test.js`) |
| `docs/` | Entwicklungsrichtlinien, Designsystem, Entscheidungen, Online-Architektur (Entwurf), Scrum |
| `.claude/agents/` | Rollen des Agenten-Teams der Maintainer |
| `CLAUDE.md` | Projektregeln der Maintainer (nutzt private Ordner; `<vault>` und `<worktrees>` sind dort Platzhalter, du brauchst sie nicht) |

## Eigene Spiele oder Karten vorschlagen
Als Issue beschreiben: Spielidee, Steuerung, Kernschleife. Ein Spiel wird in Karten zerlegt (Konstanten, reine Funktionen mit Test, Zeichnen, Verdrahtung) und ein Test je Karte vorab geschrieben. Keine Nachbauten konkreter Spiele mit deren Namen, Figuren, Grafik oder Musik.

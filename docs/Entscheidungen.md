---
title: Entscheidungen arcade
---
# Entscheidungen

> Neue Einträge mit „Nr. ?“ – die Nummer vergibt der Scrum Master beim Zusammenführen.

| Nr. | Datum | Entscheidung | Alternativen | Grund | Wer |
|---|---|---|---|---|---|
| Nr. ? | 30.11.2026 | Entwicklungsrichtlinien als eigene Doku (`docs/Entwicklungsrichtlinien.md`), übernommen und verdichtet aus einem früheren Projekt | nur CLAUDE.md und Agenten | Ein Ort für das Wie, gilt für Claude Code und Pi | Auftraggeber/Claude |
| Nr. ? | 30.11.2026 | Online-Auslegung als Entwurf: Node-Server ohne Abhängigkeiten, API `/api/v1/`, `node:sqlite`, Spitznamen statt Konten, Ranglisten pro Gruppe, Punkte per Nachrechnen mit denselben Spiel-Modulen, offline zuerst | Fremd-Backend (Firebase o. ä.), Konten mit E-Mail, öffentliche Ranglisten | Small is beautiful, Datenschutz, deterministische Spiellogik ist schon angelegt | Auftraggeber/Claude |
| Nr. ? | 30.11.2026 | Neue Agenten spieldesigner und rechts-und-quellen (aus einem früheren Projekt angepasst), Developer um Server/API ergänzt | eigener Backend-Agent | Server ist klein, Developer reicht; Balance und Recht brauchen eigene Sicht | Auftraggeber/Claude |
| Nr. ? | 02.12.2026 | Kartenstufen 1–3 (abschreiben, umsetzen, entwerfen); die lokale KI soll selbst Code schreiben, nicht nur abtippen | alle Karten mit fertigem Code | Messung 02.12.: 27 von 28 Dateien identisch mit der Referenz, weil 82 von 86 Karten den Code vorgaben | Auftraggeber |
| Nr. ? | 02.12.2026 | Repo öffentlich mit MIT-Lizenz; Historie zu einem bereinigten Basis-Commit zusammengefasst (Pfade und interne Namen entfernt) | Historie behalten, Repo löschen und neu anlegen | Sicherheit vor Verlauf; keine Forks oder PRs betroffen | Auftraggeber |
| Nr. ? | 02.12.2026 | Schlankes Designsystem: Tokens und wenige Bausteine in `arcade.css`, Doku in `docs/Designsystem.md` | Komponentenbibliothek, Design-Tool | Kleines Projekt, ein Stil; mehr lohnt erst bei parallelen UI-Mitwirkenden | Claude |
| Nr. ? | 02.12.2026 | Agententauglicher Aufbau: `AGENTS.md`, `cards/` als veröffentlichte Momentaufnahme, `npm run next` und `check`, CI, PR- und Issue-Vorlagen | Repo als einzige Wahrheit für Karten (Nachtlauf umbauen) | Nachtlauf und Obsidian-Board bleiben unverändert und funktionieren | Auftraggeber/Claude |
| Nr. ? | 30.11.2026 | Nur Repository, kein Betrieb durch uns: Wer spielen will, startet es selbst; Ranglisten nur in Gruppen; Kinder unter 16 noch offen (bis dahin strenge Auslegung) | eigener Server/VPS, öffentliche Ranglisten | Auftraggeber: „wir machen das nur als repository … Wir betreiben nichts.“ | Auftraggeber |

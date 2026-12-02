---
title: Online-Architektur arcade (Server, API, Ranglisten)
tags: [arcade, architektur, api, online]
created: 2026-11-30
status: entwurf
quelle: Auftrag 30.11.2026 (mehrere Nutzer, Scoring, Rangliste), Erfahrungen aus einem früheren Projekt, Prüfung nexu-io/opengame
---
# Online-Architektur

> Zweck: Technische Auslegung für die Online-Varianten: mehrere Nutzer, Punkte, Ranglisten, später Spielen gegeneinander.
> Status **Entwurf**: Umsetzung erst, wenn der PO Karten dafür anlegt. Grundsätze siehe [[Entwicklungsrichtlinien]].
> Entscheidet der Auftraggeber: Kosten, Fachliches (wer sieht welche Rangliste), Anmutung.

> **Betriebsmodell (Auftraggeber 30.11.2026):** arcade ist **nur ein Repository**. Wir betreiben keinen Server. Wer spielen möchte, lädt das Repo und startet es selbst (Familie, Schule, Verein). Der Server muss deshalb mit **einem Befehl** laufen, ohne Konto bei Drittdiensten, mit sicheren Standardwerten, und die Verantwortung für Daten liegt beim jeweiligen Betreiber.

## 1. Ziele und Nicht-Ziele
| Ziel | Nicht-Ziel (vorerst) |
|---|---|
| Spieler mit Spitznamen, ohne E-Mail und Passwort | Konten mit echten Daten, Social Login |
| Punkte je Spiel speichern, Bestwerte, Ranglisten (Woche, Monat, immer) | Werbung, Käufe, Telemetrie an Dritte |
| Ranglisten **nur** pro **Gruppe** (Klasse, Verein, Familie) per Beitrittscode (Auftraggeber 30.11.) | öffentliche Ranglisten, zentraler Betrieb durch uns |
| Server prüft Punkte, Schummeln lohnt nicht | perfekter Schummelschutz |
| Spiele laufen offline weiter, Punkte werden nachgereicht | Pflicht zur Verbindung |
| Phase 3: zwei Spieler gegeneinander (Pong) | große Mehrspieler-Welten |

## 2. Bausteine
```
Browser (Spiel, ES-Module) ──HTTPS──> Caddy (TLS, eigener Proxy oder Hoster)
                                          │
                                          ▼
                              server/server.js (Node, ohne Abhängigkeiten)
                               ├─ statische Dateien (/, /games/…)
                               ├─ /api/v1/…  (JSON)
                               ├─ Nachrechnen: importiert games/<spiel>/src/*.js
                               └─ node:sqlite → /data/arcade.db (Docker-Volume)
```
- **Ein Prozess, eine Datei-Datenbank.** `node:sqlite` ist in Node ≥ 22.13 ohne Zusatzpaket nutzbar; Alternative bei Problemen: JSON-Lines-Datei pro Tabelle (Entscheidung mit Nr.).
- Der Server nutzt **dieselben Spiel-Module** wie der Browser (reine Logik, siehe [[Entwicklungsrichtlinien]] Abschnitt 2). Kein zweiter Code für die Prüfung.
- Docker: Dienst `app` (Port 8080 intern), Volume `./data:/data`, `GET /healthz`. ENV: `PORT`, `DATA_DIR`, `ADMIN_PIN` (ohne gesetzte PIN sind Admin-Funktionen aus).
- **Selbst betreiben:** `docker compose up -d` bzw. `node server/server.js` genügt; ohne Server laufen die Spiele weiter wie bisher (`python3 -m http.server`). README erklärt Start, Backup und Löschen in wenigen Zeilen. Kein Nach-Hause-Telefonieren, keine Telemetrie, keine Update-Abfrage.

## 3. API v1
Alle Antworten JSON, Fehler einheitlich `{ "error": "<code>", "message": "<Text für Menschen>" }`. Versionspfad `/api/v1/`, damit spätere Änderungen alte Clients nicht brechen.
Authentisierung: `Authorization: Bearer <token>` (zufällig, 32 Byte, Server speichert nur den SHA-256-Hash).

| Methode | Pfad | Zweck | Antwort |
|---|---|---|---|
| POST | `/api/v1/players` | Spieler anlegen `{nick}` | `{playerId, nick, token}` (Token nur dieses eine Mal) |
| GET | `/api/v1/players/me` | eigener Spieler, Bestwerte | `{playerId, nick, groups[], best{spiel: punkte}}` |
| DELETE | `/api/v1/players/me` | alles zu mir löschen | `204` |
| POST | `/api/v1/groups` | Gruppe anlegen `{name}` | `{groupId, name, joinCode}` (Ersteller = Leiter) |
| POST | `/api/v1/groups/join` | beitreten `{joinCode}` | `{groupId, name}` |
| GET | `/api/v1/games` | Spiele mit Wertungsregeln | `[{game, version, formulaVersion, maxScore}]` |
| POST | `/api/v1/runs` | Partie beginnen `{game, mode}` | `{runId, seed, startedAt, formulaVersion}` |
| POST | `/api/v1/runs/{runId}/finish` | Partie abgeben `{score, durationMs, inputs}` | `{status: verified|rejected|pending, score, rank?}` |
| GET | `/api/v1/leaderboards/{game}` | Rangliste `?window=7d|30d|all&group={id}` | siehe unten |
| GET | `/healthz` | Lebenszeichen | `{ok:true, version}` |

Ranglisten-Antwort (Form angelehnt an die geplante Schnittstelle in opengame, um `formulaVersion` ergänzt):
```json
{ "game": "pong", "window": "7d", "group": "g_123", "formulaVersion": 1, "updatedAt": "2026-11-30T10:00:00Z",
  "items": [ { "rank": 1, "prevRank": 3, "nick": "Blitzfuchs", "score": 1200, "at": "2026-11-29T17:03:00Z" } ],
  "me": { "rank": 7, "score": 640 } }
```
- `formulaVersion`: Ändert sich die Punkteformel, beginnt eine neue Wertung; alte Ranglisten bleiben lesbar, werden aber nicht gemischt.
- Nur **bestätigte** Partien (`verified`) kommen in Ranglisten. Keine erfundenen oder Platzhalter-Daten in Ranglisten, auch nicht im Test-Betrieb sichtbar.

## 4. Punkte prüfen (Schummelschutz)
Stufen, von billig nach teuer; Stufe 1 und 2 sind Pflicht, Stufe 3 je Spiel, sobald es Ranglisten bekommt:
1. **Plausibilität:** Punkte ≤ `maxScore`, Dauer ≥ Mindestdauer und ≤ 2 h, `runId` gehört zum Token und wird nur einmal abgegeben, Abgabe innerhalb 24 h nach Start.
2. **Grenzen:** Körper ≤ 256 KB, je Token höchstens 1 Partie-Start pro 5 s und 200 pro Tag (Antwort `429`).
3. **Nachrechnen:** Der Client schickt Eingaben als kompaktes Protokoll `[[frame, aktion], …]` (nur Änderungen, feste Schrittweite). Der Server spielt mit `seed` und denselben Modulen nach und vergleicht die Punkte. Abweichung → `rejected`.
   - Voraussetzung: Spiellogik deterministisch (gesäter Zufall, feste Schrittweite, keine Gleitkomma-Abhängigkeit von der Bildrate).
   - Teure Prüfungen laufen nachgelagert (`pending`), Rangliste zeigt die Partie erst nach Bestätigung.
- Ehrliche Grenze: Ein Bot, der perfekte Eingaben erzeugt, besteht das Nachrechnen. Für Ranglisten unter Bekannten reicht das.

## 5. Offline zuerst
- Das Spiel startet ohne Server. Ohne Verbindung: `runId` lokal (`local-<uuid>`), Seed lokal, Abgabe landet in einer Warteschlange (`localStorage`, höchstens 50 Einträge).
- Bei Verbindung: Warteschlange abarbeiten (`POST /runs` mit `offline: true` und dem lokalen Seed, dann `finish`). Offline-Partien gelten nur, wenn Nachrechnen (Stufe 3) für das Spiel aktiv ist.
- Service Worker: Netz zuerst, Cache als Rückfall; `/api/` nie aus dem Cache beantworten (außer letzte Rangliste als „Stand von …“ markiert).

## 6. Datenmodell (SQLite)
```
players(id TEXT PK, nick TEXT, token_hash TEXT UNIQUE, created_at)
groups(id TEXT PK, name TEXT, join_code TEXT UNIQUE, owner_id TEXT)
members(group_id, player_id, joined_at, PK(group_id, player_id))
runs(id TEXT PK, player_id, game, mode, seed INTEGER, formula_version, started_at, finished_at,
     score INTEGER, status TEXT, inputs BLOB NULL)
best(player_id, game, formula_version, score, run_id, at, PK(player_id, game, formula_version))
```
- Ranglisten als Abfrage über `runs` (Fenster) bzw. `best` (immer). Bei Bedarf alle 60 s zwischenspeichern; `prevRank` aus dem letzten Zwischenstand.
- `inputs` nach 30 Tagen löschen; Partien ohne Abgabe nach 7 Tagen löschen.

## 7. Sicherheit und Datenschutz
- **Datensparsam:** nur Spitzname, Punkte, Zeitpunkte. Keine E-Mail, keine echten Namen (Spitznamen gegen eine einfache Wortliste prüfen), keine IP-Adressen in der Datenbank, Logs ohne IP oder gekürzt.
- **Kinder (DSGVO Art. 8, offen):** Bis zur Entscheidung strenge Auslegung: Erwachsene legen die Gruppe an, Ranglisten nur innerhalb der Gruppe. Verantwortlich im Sinn der DSGVO ist der jeweilige Betreiber; das Repo liefert eine Vorlage für den Datenschutzhinweis. Vor jedem Release Skill `rechtscheck` und Agent `rechts-und-quellen`.
- Löschen jederzeit über `DELETE /players/me`; Gruppenleiter können Mitglieder entfernen.
- Eingaben prüfen (Typen, Längen, erlaubte Zeichen), nur parametrisierte SQL-Abfragen.
- Antwort-Header: `Content-Security-Policy: default-src 'self'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`; CORS aus (nur gleiche Herkunft).
- Token nur im `localStorage` des Geräts; Verlust = neuer Spieler (Wiederherstellung per Gruppenleiter, Phase 2).
- Admin-Funktionen (Spieler sperren, Partien verwerfen) nur mit `ADMIN_PIN` aus der Umgebung, nie Standardwert im Betrieb.
- Backups: tägliche Kopie von `/data/arcade.db` (SQLite `VACUUM INTO`), 7 Tage aufbewahren.

## 8. Tests
- `server/test/api.test.js`: Server auf freiem Port, je Endpunkt Erfolg und Fehler (400, 401, 404, 409 doppelte Abgabe, 413, 429).
- `server/test/replay.test.js`: Je Spiel mit Ranglisten eine aufgezeichnete Partie → Server bestätigt; manipulierte Punkte → `rejected`.
- Spiel-Tests bleiben unverändert; Determinismus-Test je Spiel: gleicher Seed + gleiche Eingaben = gleicher Endzustand.

## 9. Phasen
| Phase | Inhalt | Voraussetzung |
|---|---|---|
| 0 | Spiellogik deterministisch machen (gesäter Zufall, feste Schrittweite), Server liefert nur Dateien | – |
| 1 | Spieler, Gruppen, Partien, Ranglisten (Stufen 1+2) | Phase 0, Entscheidung Auftraggeber: wer sieht welche Rangliste |
| 2 | Nachrechnen (Stufe 3), Offline-Warteschlange, Admin | Phase 1 |
| 3 | Zwei Spieler gegeneinander (Pong) über WebSocket: Server rechnet den Zustand, Clients schicken nur Eingaben | Phase 1; eine Abhängigkeit (`ws`) oder eigener minimaler WebSocket-Handshake – Entscheidung mit Nr. |
| Selbstbetrieb | README-Anleitung, Vorlage Datenschutzhinweis für Betreiber (Schule/Verein), HTTPS-Hinweis (Caddy) | – (wir betreiben nichts) |

## 10. Entschieden und offen
- Entschieden 30.11.: Ranglisten nur in Gruppen. Nur Repository, kein Betrieb durch uns (Selbstbetrieb).
- Offen: Spielen Kinder unter 16 mit? Bis dahin gilt die strenge Auslegung (Gruppe von Erwachsenen angelegt, nur Spitznamen).

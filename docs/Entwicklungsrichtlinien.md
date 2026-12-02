---
title: Entwicklungsrichtlinien arcade
tags: [arcade, richtlinien, technik]
created: 2026-11-30
status: gültig
quelle: Erfahrungen aus einem früheren Projekt (Sprints bis 30.11.2026), CLAUDE.md, [[Arbeitsvereinbarungen]]
---
# Entwicklungsrichtlinien

> Zweck: Ein Ort für das **Wie** im Code. Gilt für alle Agenten (Claude Code tagsüber, Pi nachts) und für Menschen.
> Prozess und Rollen stehen in [[Arbeitsvereinbarungen]], Server und Online-Betrieb in [[Online-Architektur]], Entscheidungen in [[Entscheidungen]].

## 1. Grundsätze („Small is beautiful“)
- **Web-Standards statt Frameworks:** Canvas, ES-Module, CSS-Variablen. Kein Build-Schritt, keine Laufzeit-Abhängigkeiten im Browser.
- **Jede Abhängigkeit braucht einen Grund** und eine Zeile in [[Entscheidungen]]. Im Zweifel Node-Bordmittel (`node:http`, `node:test`, `node:crypto`, `node:sqlite`).
- **Klein und lauffähig:** eine Karte = eine Funktion = ein Test = ein Commit. Lieber weglassen als halb ausliefern.
- **Datenschutz by Design:** keine Tracker, keine Fremdserver (Schriften, CDNs, Analytics). Was nicht erhoben wird, muss nicht geschützt werden.

## 2. Aufbau eines Spiels
```
games/<spiel>/
  index.html        Einstieg, lädt src/main.js
  src/config.js     Konstanten (Feldgröße, Tempo, Punkte zum Sieg)
  src/state.js      createState() – reiner Anfangszustand
  src/game.js       step(state, input, dt) – reine Spiellogik, kein DOM
  src/*.js          weitere reine Funktionen (physics, ai, score …)
  src/render.js     Zeichnen auf Canvas – einzige Stelle mit ctx
  src/input.js      Tasten/Touch → Aktionen (reine Abbildung)
  src/main.js       Verdrahtung: Schleife, Events, DOM
  test/kNN-*.test.js  vorgegebene Tests je Karte (nie vom Agenten ändern)
```
- **Spiellogik ist rein und deterministisch:** keine Uhr, kein DOM, kein `Math.random()` direkt. Zufall nur über einen übergebenen, gesäten Generator (`rng(seed)`), Zeit nur über `dt`.
  Grund: Tests ohne Browser, und der Server kann eine Partie später **nachrechnen** ([[Online-Architektur]] Abschnitt 4).
- **Feste Schrittweite** für Physik (z. B. 1/60 s, Rest akkumulieren), `dt` pro Bild nach oben begrenzen (Schutz gegen Sprünge nach Tab-Wechsel).
- Zustand als einfache Objekte (JSON-fähig). Keine Klassen-Hierarchien.

## 3. Code-Stil
- Leichtgewichtig. Ein Kommentar je Funktion oder logischem Block, nicht je Zeile.
- **Jede Datei beginnt mit einem Info-Kopf:** Zweck, Eingaben/Ausgaben, Abhängigkeiten, Nutzung.
- Deutsche Kommentare und Texte, englische Bezeichner im Code sind erlaubt; pro Datei einheitlich.
- Farben und Schriften nur über CSS-Variablen in `arcade.css` (gemeinsamer Neon-Stil), keine festen Farbwerte in Spielen.

## 4. Bedienung und Geräte
- Jedes Spiel mit Tastatur **und** Touch spielbar, sobald es auf Tablet/Handy laufen soll. Trefferflächen **≥ 48 px** (Kinder: 56 px).
- Hochformat 390×844 im **vollsten** Zustand prüfen (alle Anzeigen sichtbar), nicht nur im leeren Startbild.
- Gehaltene Tasten bei `blur`/`visibilitychange` zurücksetzen; Pause bei verstecktem Tab.
- `prefers-reduced-motion` beachten (keine Vollbild-Blitze > 3 Hz), Kontrast nach WCAG, Ton nur nach Nutzergeste und mit Stummschalter.
- Leistung: im Leerlauf keine Dauer-Animationen auf der ganzen Fläche; pro Bild nur zeichnen, was sich ändert.

## 5. Tests
- `npm test` (Node ≥ 20, `node:test`) ist die Wahrheit. Tests unter `games/*/test/` gibt die Planung vor; **Agenten ändern sie nie** (Nachtlauf bricht sonst ab).
- Neue Logik → neuer Test im selben Commit. Fehlerbehebung → erst ein Test, der den Fehler zeigt.
- Server/API: eigene Tests unter `server/test/` gegen einen Server auf freiem Port (siehe [[Online-Architektur]] Abschnitt 8).
- Ehrlich berichten: Was nicht automatisch prüfbar ist (echtes Gerät, Finger, Ton), heißt „fertig, vorbehaltlich Gerätetest“.

## 6. Git und Zusammenarbeit
- Nie auf `main` committen (Hook `pre-commit`). Jeder schreibende Agent arbeitet in seinem Worktree `<worktrees>/<name>`, Branch `worktree/<name>`.
- Vor neuer Arbeit `main` hereinholen. Fertige Commits dem Scrum Master melden; **nur er** führt per ff-only zusammen und vergibt die Nummern in [[Entscheidungen]] (neue Zeilen mit „Nr. ?“).
- Commit-Nachricht: `kNN: <Ziel>` bei Karten, sonst kurz und im Präsens.
- Keine Geheimnisse ins Repo (das Repo ist öffentlich): `.env`, Schlüssel, PINs nur über Umgebungsvariablen.

## 7. Server und Betrieb (Kurzfassung)
- Ein Node-Server ohne Abhängigkeiten (`server/server.js`) liefert die statischen Dateien und die API unter `/api/v1/` aus. Details, Endpunkte und Sicherheitsregeln: [[Online-Architektur]].
- Lokal: `node server/server.js` oder Docker (`docker compose up -d --build`). Bis dahin reicht `python3 -m http.server`.
- HTTPS im WLAN über einen Caddy-Proxy; Offline-Betrieb (Service Worker) nur über HTTPS oder localhost.
- Spiele laufen **auch ohne Server** weiter (Offline zuerst). Online-Funktionen sind ein Zusatz, kein Muss.

## 8. Definition of Done (technisch)
1. Tests der Karte und `npm test` grün – ausgeführt von Skript oder qa-tester, nicht nur vom Autor.
2. Info-Kopf vorhanden, keine festen Farben, keine neue Abhängigkeit ohne Entscheidung.
3. Bei UI: Sichtprüfung Quer- und Hochformat. Bei API: Endpunkt-Test inkl. Fehlerfälle (400/401/413/429).
4. Entscheidung mit „Nr. ?“ in [[Entscheidungen]], Ergebniszeile auf der Karte.

## 9. Fix-Regel
1 kritischer Fehler → fixen. 5+ risikoarme → fixen. Darunter nur im Testbericht festhalten.

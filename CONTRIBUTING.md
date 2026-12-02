---
title: Mitwirken an arcade
tags: [arcade, mitwirken, games, lokale-ki]
created: 2026-12-01
status: entwurf
---
# Mitwirken: Arcade-Games mit Frontier- und lokalen Modellen

> Zweck: Einstieg für Collaborators. Welche Skills helfen, wie Mensch, Frontier-Modell und lokales Modell zusammenarbeiten, wo welche Information liegt.
> Kurzfassung für Agenten: [AGENTS.md](AGENTS.md). Vertiefung: [Entwicklungsrichtlinien](docs/Entwicklungsrichtlinien.md), [Arbeitsvereinbarungen](docs/Scrum/Arbeitsvereinbarungen.md), [Entscheidungen](docs/Entscheidungen.md), [Online-Architektur](docs/Online-Architektur.md) (Entwurf).

## 1. Die Idee
Wir bauen kleine Arcade-Games gemeinsam mit zwei Sorten von Modellen:
- Das **Frontier-Modell** (bei uns Claude Code) plant, strukturiert und zerlegt ein Spiel in kleine Karten.
- Das **lokale Modell** (bei uns Qwen über den Coding-Agenten Pi) arbeitet die einfachen Karten ab, meist nachts.
- **Menschen** entscheiden, spielen, prüfen und nehmen ab.

Die Qualität entsteht in der Planung: Ein lokales Modell soll übersetzen, nicht erfinden.

| Wer | Aufgaben |
|---|---|
| Mensch | Spielidee, Anmutung, Fachliches, Kosten, Abnahme, Zusammenführen freigeben |
| Frontier-Modell | Spielentwurf, Architektur, Gerüst, Tests, Referenzlösung, Karten, Review, schwierige Karten |
| Lokales Modell | genau eine Karte: eine Funktion oder Datei umsetzen |
| Skript | Karte wählen, testen, committen, Status setzen |

## 2. Skills für Games Development
Niemand muss alles können. Such dir einen Bereich aus.

| Skill | Worum es geht |
|---|---|
| Spieldesign | Kernschleife, Steuerung, Schwierigkeit, Balance, Spielgefühl |
| Game-Loop | feste Schrittweite, begrenztes `dt`, Pause bei verstecktem Tab |
| Zustand und Logik | einfache JSON-fähige Objekte, `step(state, input, dt)` ohne DOM |
| Determinismus | Zufall nur über gesäten Generator, Zeit nur über `dt` |
| Mathematik und Physik | Bewegung, Kollision, Abprallwinkel, Raster und Wegfindung |
| Canvas und Gestaltung | Zeichnen nur in `render.js`, Farben aus `arcade.css`, Lesbarkeit |
| Eingabe | Tastatur und Touch auf Aktionen abbilden, Trefferflächen ab 48 px |
| Barrierefreiheit | Kontrast, `prefers-reduced-motion`, Ton nur nach Nutzergeste |
| Testen | `node:test`, reine Funktionen, Fake-Context fürs Zeichnen, Gerätetest |
| Web-Technik | ES-Module, keine Laufzeit-Abhängigkeiten, kein Build-Schritt |
| Recht und Quellen | eigene Spielideen, Namen, Grafiken und Klänge, Lizenzen, Datenschutz |

Keine Nachbauten konkreter Spiele mit deren Namen, Figuren, Grafik, Musik oder Levels. Ein bekanntes Genre mit eigener Gestaltung ist in Ordnung.

## 3. Skills für lokale und Frontier-Modelle

| Skill | Worum es geht |
|---|---|
| Aufgaben zerlegen | Abhängigkeiten ordnen, Karten klein genug schneiden |
| Präzise Aufträge | fertige Ausdrücke und Rückgabewerte statt offener Beschreibung |
| Modell und Hardware wählen | Modellgröße, Quantisierung, Kontextlänge, Arbeitsspeicher |
| Lokaler Betrieb | Modellserver mit OpenAI-kompatibler API (bei uns `llama.cpp`), Coding-Agent (Pi) |
| Leistung beobachten | Token pro Sekunde, Speicherdruck, Auslagerungsspeicher, Zeit je Karte |
| Leitplanken | wenige Werkzeuge, eigener Worktree, Tests schreibgeschützt, Zeitlimit |
| Ergebnisse prüfen | Diff lesen, Sonderfälle für Testwerte suchen, selbst testen und spielen |

Du kannst ein anderes lokales Modell, einen anderen Agenten oder ein anderes Frontier-Modell nutzen. Wichtig sind Kartenformat und Leitplanken.

### Unsere Erfahrungen
Referenz: Mac mit 24 GB RAM, Qwen3.6-35B-A3B (Q3), `llama.cpp`.
- Pong (26.11.2026): 19 von 21 Karten in einem Nachtlauf grün, 84 Minuten insgesamt.
- Eine Formel-Karte hing 30 Minuten. Eine Verdrahtungskarte scheiterte, weil eine Abhängigkeit fehlte und das Modell sie falsch nachbaute.
- Das Modell belegt rund 18 GB. Bei Speicherdruck (01.12.2026) sank das Tempo auf etwa 1 bis 4 Token pro Sekunde, und eine einfache Karte lief ins verkürzte Limit von 7 Minuten. Vor dem Lauf andere Programme beenden.
- Ist ein Test mit den Schritten nicht erfüllbar, neigt das Modell zu Sonderfällen für Testwerte. Deshalb prüft die Planung jede Karte vorab mit einer Referenzlösung.

## 4. Datenhierarchie
Code, Aufgaben und Werkzeuge liegen getrennt. **Öffentlich ist nur dieses Repository**, einschließlich einer Momentaufnahme der Karten in `cards/`.

| Ebene | Ort | Inhalt | Sichtbarkeit |
|---|---|---|---|
| Code | dieses Repo | Spiele, Tests, Doku, Agentenrollen | öffentlich |
| Aufgaben | `cards/` im Repo (Momentaufnahme) und privater Obsidian-Vault der Maintainer | Karten; Boards, Regeln, Vorlagen nur im Vault | Karten öffentlich, Rest privat |
| Werkzeuge | lokaler Ordner | Nachtlauf-Skripte, Logs, Referenzlösung | nur lokal |
| Arbeitskopien | Git-Worktrees | ein Branch je schreibendem Agenten | nur lokal |

```
arcade-games/                      (dieses Repo)
  index.html, arcade.css           Startseite und gemeinsamer Stil
  games/<spiel>/
    index.html, src/               Spiel
    test/kNN-*.test.js             vorgegebener Test zur Karte kNN
  cards/                           Aufgabenkarten kNN-*.md
  scripts/                         check.js, next.js
  docs/                            Richtlinien, Designsystem, Entscheidungen, Scrum
  .claude/agents/                  Rollen des Agenten-Teams
  CLAUDE.md                        Projektregeln für Agenten
```

Die Rangfolge bei Widersprüchen:
1. Entscheidung des Auftraggebers, festgehalten in `docs/Entscheidungen.md`.
2. Regeln im Repo: `CLAUDE.md`, Entwicklungsrichtlinien, Arbeitsvereinbarungen.
3. Die Karte: Auftrag für genau eine Änderung. Was den Regeln widerspricht, gilt nicht.
4. Der Test: Maßstab, ob die Karte erfüllt ist. Ein falscher Test wird in der Planung korrigiert, nie vom ausführenden Agenten.

## 5. Projektmanagement mit Karten
Eine Karte ist eine Markdown-Datei ([Format](cards/README.md)). Die Maintainer pflegen sie in einem privaten Obsidian-Vault und veröffentlichen den Stand in `cards/`. Der Status steht im Frontmatter, [Obsidian Bases](https://help.obsidian.md/bases) erzeugt daraus die Boards.

### Struktur des Vaults
```
<vault>/
  00-start.md                      Übersicht aller Projekte
  _system/regeln-agent.md          feste Regeln für das lokale Modell
  _system/vorlagen/karte.md        Vorlage für neue Karten
  _blaupause/                      Muster für neue Projekte (Board, Rollen, Hooks)
  <projekt>/
    00-board.md                    Product Goal und eingebettete Ansichten
    karten.base                    Ansichten: Board, Nacht, Sprint, je Status
    kNN-<kürzel>-<titel>.md        eine Karte je Datei
```

### Frontmatter einer Karte
| Feld | Bedeutung |
|---|---|
| `status` | Stand der Karte (siehe unten) |
| `projekt` | Projektname |
| `prio` | Reihenfolge, kleine Zahl zuerst |
| `sprint` | Sprintnummer; ohne sie läuft die Karte nicht im Nachtlauf |
| `schaetzung` | erwartete Minuten für das lokale Modell |
| `von` | `mensch` oder `agent` |
| `erstellt` | Datum |

### Aufbau einer Karte
````markdown
---
status: offen
projekt: arcade
prio: 2
sprint: 1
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

### Stufen: wie viel verrät die Karte?
Ziel ist, dass das lokale Modell **selbst Code schreibt** und nicht nur abtippt. Jede Karte hat deshalb eine Stufe (Feld `stufe` im Kopf):

| Stufe | Die Karte enthält | Das Modell muss |
|---|---|---|
| 1 Abschreiben | fertigen Code | übernehmen (nur für Konfiguration, Zeichnen, Verdrahtung) |
| 2 Umsetzen | Ziel, Signatur und die Regeln in Worten | aus den Regeln den Code schreiben |
| 3 Entwerfen | Ziel und Signatur, die Regeln stehen nur im Test | den Test lesen und die Regeln selbst ableiten |

- Stufe 3 braucht Tests, die die Regel eindeutig festlegen (mehrere Messpunkte, Randfälle). Nur dann ist die Karte fair.
- Die Referenzlösung enthält immer den fertigen Code. Sie prüft vorab, dass jede Karte lösbar ist, und bleibt privat.
- Die Stufe steht auch im Ergebnis des Nachtlaufs. So lässt sich messen, was das Modell auf welcher Stufe schafft (Auswertung: Anteil grüner Karten, Zeit, Abweichung von der Referenz).
- Stufe 1 darf höchstens ein Drittel der Karten eines Spiels sein.

### Gute Karten
- Eine Karte = eine Funktion oder Datei = ein Test = ein Commit.
- 1 bis 6 nummerierte Schritte, Abhängigkeiten beim Namen nennen („nutze `clamp` aus `physics.js`, nicht neu schreiben“).
- Reihenfolge der Nummern = Reihenfolge der Abhängigkeiten, Verdrahtung (`step`, `main`) zuletzt.
- Gemeinsame Werte in `config.js`.
- Keine Begründungen, Alternativen oder Gesamtspezifikation in der Karte.
- Richtwerte: Konstanten 2 Minuten, einfache Funktion 3, Schleife oder Verzweigungen 4, Formeln 5, Verdrahtung 6 bis 7.

### Statusfluss
`vorschlag → offen → in-arbeit → erledigt → getestet → abgenommen`

| Status | Wer setzt ihn |
|---|---|
| `vorschlag` | alle; im Nachtlauf das Skript aus Vorschlägen des lokalen Modells (höchstens 3) |
| `offen` | Product Owner; das Skript nach einem Fehlschlag |
| `in-arbeit`, `erledigt` | umsetzende Rolle bzw. Skript |
| `getestet` | qa-tester bzw. Skript, nur nach eigenem Testlauf |
| `abgenommen` | nur der Auftraggeber |

## 6. Der Takt: Tag, Nacht, Morgen
1. **Tag:** Das Frontier-Modell entwirft mit dem Menschen, schreibt eine Referenzlösung, daraus Gerüst (`throw new Error('TODO kNN')`), Tests und Karten. Jede Karte muss ohne ihre Lösung rot und mit ihr grün sein.
2. **Nacht:** Das lokale Modell bekommt eine Karte nach der anderen.
3. **Morgen:** Log und Diffs prüfen, `npm test`, spielen, rote Karten tagsüber lösen, abnehmen.

### Zweck der Nachtlauf-Skripte
Die Skripte sind **nicht Teil dieses Repos**. Wer den Ablauf nachbauen will, braucht diese Bausteine:

| Baustein | Zweck |
|---|---|
| Menüleisten-Widget | fragt zur festen Zeit, ob gestartet werden soll, und zeigt Karten und Dauer. Nach „später“ oder ohne Antwort startet es, sobald der Rechner unbenutzt ist |
| `nachtlauf.conf` | Einstellungen: Kartenordner, Worktree, Port, Höchstzahl, Ruhezustand |
| `nachtlauf.sh` | hält den Rechner wach, startet den Modellserver und die Schleife, beendet am Ende den Server und legt den Rechner schlafen |
| `nachtlauf-liste.sh` | wählt Karten mit `offen` und `sprint`, sortiert nach Sprint, Priorität, Name |
| `karten-schleife.sh` | gibt dem Agenten je eine Karte, prüft, committet oder setzt zurück, schreibt das Ergebnis auf die Karte |
| Server-Skript | betreibt den lokalen Modellserver und startet ihn nach Abstürzen neu |
| `karten-generator.py` | erzeugt aus der markierten Referenzlösung Gerüst und Karten und prüft ihre Reihenfolge |

Leitplanken der Schleife:
- Das lokale Modell darf nur lesen, bearbeiten und schreiben. Es hat keine Shell und führt kein Git aus.
- Es arbeitet in einem eigenen Worktree (`worktree/pi`), nie auf `main`.
- Änderungen unter `test/` verwerfen die Karte, Änderungen am Vault durch das Modell brechen den Lauf ab.
- Grün: Commit und `getestet`. Rot oder Zeitlimit (900 s): zurücksetzen und `offen`.
- Nach 3 Fehlschlägen in Folge stoppt der Lauf.

Die **Referenzlösung** gehört nie ins Repo, sonst ist die Aufgabe für das lokale Modell sinnlos.

## 7. So machst du mit
1. Repo klonen (ohne Schreibrecht: forken). Du brauchst Node 20 oder neuer.
2. `npm run next` zeigt offene Karten. Testen mit `npm test`; `npm run check` vergleicht je Karte Test und Status (das läuft auch in der CI).
3. Spielen: `python3 -m http.server`, dann http://localhost:8000.
4. Eigener Branch, nie direkt auf `main`. Änderungen als Pull Request einreichen; zusammengeführt wird nach Review.
5. Sprich eine Karte vorher ab (Issue „Karte übernehmen“), damit niemand doppelt arbeitet. Der Status in `cards/` ist eine Momentaufnahme; maßgeblich ist der Test. Du kannst auch einen eigenen Vault nach der Struktur oben anlegen.
6. Commit-Nachricht bei Karten: `kNN: <Ziel>`.

**Fertig** heißt: Test der Karte grün, bestehende grüne Tests bleiben grün, Info-Kopf in jeder neuen Datei, keine neue Abhängigkeit ohne Eintrag in `docs/Entscheidungen.md` (Nummer „Nr. ?“), bei Oberflächen eine Sichtprüfung.

Das Repo ist öffentlich: keine Schlüssel, Passwörter, persönlichen Daten oder persönlichen Pfade.

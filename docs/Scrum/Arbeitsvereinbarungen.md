---
title: Arbeitsvereinbarungen arcade
quelle: früheres Projekt (Sprints 1–2), interne Scrum-Vorlage, Einwände Advocatus Diaboli 26.11.2026
---
# Arbeitsvereinbarungen

> Zweck: Spielregeln des Teams. Wird von `neues-projekt.sh` nach `docs/Scrum/` im Code-Projekt kopiert.
> Grundtakt: **Tagsüber Planung – nachts Umsetzung – morgens Review.**

## 1. Tagesrhythmus
| Phase | Wer | Was | Ergebnis |
|---|---|---|---|
| **Tag: Planung** | Auftraggeber + PO (Claude Code) | Wünsche → Karten, Refinement, `sprint: N` setzen | Karten `offen` mit `prio`, `sprint` und Testbefehl |
| **Übergang** | Widget ☾ (Nachtlauf-Skripte, nicht im Repo) | 17:00 Abfrage: 15/30/60 Min., jetzt, heute nicht. Start nur, wenn der Rechner 5 Min. unbenutzt ist | Nachtlauf startet, Bildschirm aus |
| **Nacht: Umsetzung** | Skript + Pi (lokal) | je Karte: Pi frisch, Skript testet, committet, setzt Status | Commits auf `worktree/pi`, Karten `getestet` oder zurück auf `offen` |
| **Morgen: Review** | Auftraggeber + SM + Reviewer (Claude Code) | Nachtlog, Diffs prüfen, je Karte a/b/c (auch Rückstau aus `erledigt`/`getestet`), SM führt zusammen | Karten `abgenommen`, master aktuell, eine Verbesserung |
| **Sprint-Wechsel** | Auftraggeber + SM + AD | AD prüft Sprint Goal und Entscheidungen des Sprints (zuletzt, kein Veto); `scripts/release.sh` | Einwände als Risiko, Tag `v0.N` + CHANGELOG |

- Scrum-Events nur, wenn der Auftraggeber da ist. Eine Nacht ist **kein Sprint**, sondern ein Lauf, der ins nächste Review eingeht.
- Ein Sprint = mehrere Tag/Nacht-Zyklen bis zum Sprint Goal. Sprint-Release: `scripts/release.sh <kartenordner>` durch den SM (ohne Remote; `/ship` nur optional bei GitHub-Projekten).

## 2. Artefakte = Obsidian-Karten
| Scrum | Hier |
|---|---|
| Product Goal | Kopf von `<vault>/arcade/00-board.md` |
| Product Backlog | Karten `vorschlag` / `offen`, geordnet nach `prio` |
| Sprint Backlog | Karten mit `sprint: N` – genau diese nimmt der Nachtlauf |
| Increment | Karten `getestet`, ein Commit je Karte |
| Abnahme | `abgenommen`, nur der Auftraggeber im Morgen-Review |

## 3. Wer setzt welchen Status
| Status | Tag (Claude Code) | Nacht (Skript) |
|---|---|---|
| `vorschlag` | jeder | Skript aus den VORSCHLAG-Zeilen von Pi, höchstens 3 pro Nacht |
| `offen`, `prio`, `sprint` | PO | Skript setzt nach Fehlschlag zurück auf `offen` |
| `in-arbeit`, `erledigt` | Developer, ui-ux | Skript |
| `getestet` | qa-tester | Skript, nur nach **eigenem** Testlauf |
| `abgenommen` | nur Auftraggeber | – |

Pi selbst setzt keinen Status, committet nicht und legt keine Karten an ([[regeln-agent]]).

## 4. Nachtlauf-Regeln (Skript, Karten k08/k09)
1. Karte wählen: `offen` + `sprint`, sortiert nach sprint, prio, Name. Pi bekommt genau diese eine Karte.
2. Pi arbeitet nur im Worktree `<worktrees>/pi` (Branch `worktree/pi`), nie auf master. Pi hat **kein Shell-Werkzeug** (nur Lesen, Bearbeiten, Schreiben); Tests führt nur das Skript aus.
   Nach jeder Karte: Vault per `git status` unverändert durch Pi, sonst Abbruch und Rücksetzen.
3. Diff ändert etwas unter `test/` → Lauf der Karte abgebrochen, Rücksetzen.
4. Skript führt den Testbefehl der Karte aus. Grün → `getestet`, Commit `kNN: <Ziel>`, Commit-ID ins Ergebnis.
5. Rot → `git reset --hard` + `git clean -fd` auf den letzten Commit, Karte zurück auf `offen`, Ergebniszeile „Nacht <datum>: Test rot – <grund>“, in dieser Nacht nicht erneut.
6. Stopp nach `MAX` Karten oder 3 Fehlschlägen in Folge. Am Ende Commit des Vaults (Kartenstände).

## 5. Entscheidungsrahmen
- Das Team entscheidet selbst, außer **Kosten**, **Fachliches** und **Anmutung** – das entscheidet der Auftraggeber.
- Anmutungsfragen als 2–3 Varianten mit Vorschau. Sonst meldet das Team: `# | Wahl | Alternativen | Grund`.

## 6. Definition of Done
- Testbefehl der Karte grün (vom Skript oder qa-tester ausgeführt, nie nur von dem, der den Code schrieb) und `npm test` grün.
- Diff im Morgen-Review gesehen. Bei UI Sichtprüfung. Entscheidung mit „Nr. ?“ in `docs/Entscheidungen.md`.
- Nicht automatisch prüfbar (echtes Gerät) → „fertig, vorbehaltlich Gerätetest“.

## 7. Fix-Regel
1 kritischer Fehler → fixen. 5+ risikoarme → fixen. Darunter nur Testbericht.

## 8. Worktrees und master
- Jeder schreibende Agent hat einen eigenen Worktree `<worktrees>/<agent>`, Branch `worktree/<agent>`; Pi hat `<worktrees>/pi`.
- Nur der SM führt per ff-only nach master zusammen (Hooks, `PROJEKT_SM=1`). `worktree/pi` jeden Morgen nach dem Review.
- Aufträge an Developer und ui-ux nur über den PO.

## 9. Rollen klein anfangen
Pflicht sind nur **PO** (Planung) und **Reviewer** (Morgen-Review). SM, ui-ux, qa-tester, AD und Fachagenten kommen dazu, wenn das Projekt sie braucht (vgl. Skill `ki-wissensbasis`: mit 2 Rollen anfangen).

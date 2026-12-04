# Arcade

Kleine Arcade-Spiele im Browser: Canvas, ES-Module, keine Abhängigkeiten, gemeinsamer Neon-Stil (`arcade.css`).

| Spiel | Ordner | Steuerung |
|---|---|---|
| Pong | `games/pong` | W/S, P = Pause, Leertaste = neu |
| Flatterflug | `games/flatterflug` | Leertaste, Pfeil hoch oder Klick |
| Blockbrecher | `games/blockbrecher` | ← → oder A/D, Leertaste = Abschuss |
| Tipp-Maulwurf | `games/tipp-maulwurf` | Wörter tippen; Stufe 1–5 und Modus Arcade/Übung im Menü |
| Labyrinth-Jagd | `games/labyrinth` | Pfeile oder WASD, Leertaste = neu/weiter |
| Tropfenfang | `games/tropfenfang` | Eimer mit Pfeilen/A-D oder Finger bewegen; Wasser und Gold fangen, Gift meiden (im Aufbau, Karten Stufe 1–3) |
| Schlange | `games/schlange` | Pfeile oder WASD; Futter fressen, Wänden und dem eigenen Schwanz ausweichen (im Aufbau, Karten Stufe 1–3) |

**Starten:** `python3 -m http.server` im Ordner, dann http://localhost:8000 (ES-Module brauchen einen Server, `file://` geht nicht).
**Testen:** `npm test` (Node ≥ 20).

**Mitmachen:** [AGENTS.md](AGENTS.md) (Kurzfassung für Agenten), [CONTRIBUTING.md](CONTRIBUTING.md) – Skills, Rollen, Karten und Ablauf mit Frontier- und lokalen Modellen.

## Wie es entsteht
Tagsüber plant Claude Code jedes Spiel als Gerüst: Funktionen als Platzhalter (`throw new Error('TODO kNN')`) und vorgegebene Tests je Funktion.
Nachts setzt ein lokales Modell (Qwen über den Coding-Agenten Pi) eine Karte nach der anderen um – eine Funktion, ein Test, ein Commit.
Morgens werden die Ergebnisse geprüft und zusammengeführt. Tests unter `games/*/test/` werden vom Agenten nie geändert.

**Lizenz:** [MIT](LICENSE).

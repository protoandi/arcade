---
title: Designsystem arcade
tags: [arcade, design, ui]
created: 2026-12-02
status: aktiv
---
# Designsystem

> Zweck: gemeinsamer Neon-Stil für Startseite und alle Spiele, ohne Framework. Quelle der Wahrheit ist `arcade.css`; diese Seite erklärt nur, wie man es benutzt.
> Entscheidung: Ein **schlankes** Designsystem genügt (Tokens plus wenige Bausteine). Eine Komponentenbibliothek oder ein Design-Tool lohnt sich erst, wenn mehrere Menschen parallel Oberflächen bauen.

## Regeln
- Farben, Abstände und Größen nur über die CSS-Variablen aus `:root` in `arcade.css`, keine festen Werte in Spielen.
- Ein Spiel bindet `arcade.css` ein und ergänzt nur Spielspezifisches im eigenen `<style>`.
- Tastatur und Touch: Trefferflächen mindestens `--treffer` (48 px), Fokus sichtbar, Bewegung respektiert `prefers-reduced-motion`.
- Animation ist nie die einzige Information.

## Tokens
| Token | Wert | Kontrast auf `--bg` | Einsatz |
|---|---|---|---|
| `--bg` | `#05001a` | – | Hintergrund |
| `--text` | `#fff` | 20,6 | Fließtext |
| `--text-leise` | `#ccc` | 12,8 | Beschreibungen |
| `--text-hinweis` | `#aaa` | 8,9 | Hinweise, Fußzeile |
| `--pink` | `#ff00e6` | 6,3 | Titel, Akzent |
| `--cyan` | `#00e5ff` | 13,4 | Links, Rahmen |
| `--gelb` | `#ffe600` | 16,2 | Überschriften, Fokus, Status |
| `--gruen` | `#39ff14` | 15,2 | Spielfarbe |
| `--orange` | `#ff9f1c` | 10,0 | Spielfarbe |
| `--abstand` / `--abstand-gross` | 12 px / 20 px | – | Lücken |
| `--treffer` | 48 px | – | Mindestgröße bedienbarer Flächen |
| `--breite` | `min(960px, 92vw)` | – | Inhaltsbreite Startseite |

Alle Textfarben erfüllen WCAG AA (mindestens 4,5).

## Bausteine
| Klasse | Zweck |
|---|---|
| `h1` | Seitentitel mit Neonleuchten |
| `.raster` + `.spiel` | Kachelraster; Farbe der Kachel über `style="--c: var(--cyan)"` |
| `.spiel.bald` | gesperrte Kachel für noch nicht gebaute Spiele |
| `.abschnitt` | Inhaltsblock mit gelber Überschrift (`h2`) |
| `.knopf` | Link als Schaltfläche |
| `.zurueck` | Link „← Arcade“ oben links auf Spielseiten |
| `.hilfe`, `.fuss` | Hinweise in leiser Farbe |
| `.blink` | blinkender Hinweis (entfällt bei reduzierter Bewegung) |

## Neues Spiel einbinden
1. Spielseite `games/<name>/index.html` mit `<link rel="stylesheet" href="../../arcade.css">` und `.zurueck`-Link.
2. Kachel in `index.html` ergänzen, Farbe aus den Tokens wählen.
3. Sichtprüfung im Quer- und Hochformat.

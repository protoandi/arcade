# arcade · Projektanweisungen für Claude
<!-- Zweck: Kontext und Regeln für alle Agenten in diesem Projekt. Erzeugt von neues-projekt.sh (Blaupause <vault>/_blaupause). -->

Product Goal: Arcade-Sammlung im Browser: Pong, Flatterflug, Blockbrecher, Tipp-Maulwurf (Zehn-Finger-Training) und Labyrinth-Jagd

## Regeln
- Mitwirkende ohne Zugriff auf den privaten Vault: [AGENTS.md](AGENTS.md) und `cards/` (veröffentlichter Kartenstand).
- Platzhalter `<vault>` (Kartenordner) und `<worktrees>`: echte Pfade stehen lokal in `CLAUDE.local.md` (nicht im Repo).
- Nur im Projektordner arbeiten. Tests: `npm test`.
- Aufgaben = Obsidian-Karten in `<vault>/arcade/` (eine Notiz pro Karte, `status:` im Kopf). Board: `00-board.md`.
- Status nur so: `vorschlag → offen → in-arbeit → erledigt → getestet → abgenommen`. `abgenommen` setzt nur der Auftraggeber.
- Entscheidungen als Tabelle in `docs/Entscheidungen.md`, neue mit „Nr. ?“.
- Fix-Regel: 1 kritischer Fehler → fixen, 5+ risikoarme → fixen, sonst nur berichten.
- Dokus als md mit YAML-Frontmatter und `[[Wikilinks]]`.
- Technik: `docs/Entwicklungsrichtlinien.md` (Code, Tests, Git, DoD). Server, API, Ranglisten: `docs/Online-Architektur.md` (Entwurf).

## Team
Scrum-Team in `.claude/agents/`: scrum-master, product-owner, developer, ui-ux, qa-tester, Fachagenten spieldesigner und rechts-und-quellen (nur lesend), Gast advocatus-diaboli. Spielregeln: `docs/Scrum/Arbeitsvereinbarungen.md`. gstack-Skills je Schritt: `<vault>/_blaupause/gstack/gstack-skills.md`.

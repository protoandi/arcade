#!/bin/zsh
# release.sh – Sprint-Release ohne Remote: CHANGELOG aus abgenommenen Karten, Commit und Tag v0.N auf master
# Eingabe:  $1 = Kartenordner im Vault (z. B. <vault>/<projekt>); Aufruf im Code-Repo auf master
# Ausgabe:  CHANGELOG.md um einen Abschnitt „v0.N – <datum>“ ergänzt (nur Karten, die dort noch nicht stehen), Commit + Tag
# Abhängig: git, awk; Hooks der Blaupause (setzt PROJEKT_SM=1 – nur der Scrum Master ruft es auf)
# Nutzung:  ./scripts/release.sh <vault>/pong
set -e
KARTEN="${1:?Kartenordner fehlt}"; LOG=CHANGELOG.md
[[ "$(git branch --show-current)" == (master|main) ]] || { echo "Bitte auf master/main ausführen."; exit 1 }
[[ -z "$(git status --porcelain)" ]] || { echo "Arbeitsbaum nicht sauber."; exit 1 }

# Nächste Versionsnummer aus dem letzten Tag v0.N
n=$(git tag -l 'v0.*' | sed 's/^v0\.//' | sort -n | tail -1); V="v0.$(( ${n:-0} + 1 ))"

# Abgenommene Karten, die noch nicht im CHANGELOG stehen: „- kNN-titel: <Ziel>“
touch $LOG; neu=()
for f in "$KARTEN"/k*.md(N); do
  name=${f:t:r}; grep -q "^- $name:" $LOG && continue
  awk 'NR>1&&/^---$/{exit} /^status: abgenommen/{ok=1} END{exit !ok}' "$f" || continue
  ziel=$(awk '/^## Ziel/{getline; print; exit}' "$f"); neu+=("- $name: $ziel")
done
(( ${#neu} )) || { echo "Keine neu abgenommenen Karten – kein Release."; exit 0 }

# CHANGELOG oben ergänzen, committen, taggen
{ print "## $V – $(date +%F)"; print -rl -- $neu; print; cat $LOG } > $LOG.neu && mv $LOG.neu $LOG
export PROJEKT_SM=1
git add $LOG && git commit -qm "Release $V" && git tag -a $V -m "Release $V"
echo "$V: ${#neu} Karten"; print -rl -- $neu

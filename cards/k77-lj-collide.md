---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 5
von: mensch
erstellt: 2026-11-27
---
## Ziel
Labyrinth-Jagd: Zusammenstöße kosten ein Leben oder bringen Punkte.

## Schritte
Datei: `games/labyrinth/src/game.js` · Funktion: `collide(state)` · Erwartete Werte stehen in `games/labyrinth/test/k77-lj-collide.test.js` (nur lesen).
1. Ersetze in `collide` nur die Zeile `throw new Error('TODO k77');` durch:
```js
  const p = state.player;
  const hit = (h) => h.x === p.x && h.y === p.y;
  const n = state.hunters.filter(hit).length;
  if (n === 0) return state;
  if (state.scared > 0) {
    return { ...state, score: state.score + 200 * n, hunters: state.hunters.map((h) => (hit(h) ? { ...h, x: h.home.x, y: h.home.y } : h)) };
  }
  const lives = state.lives - 1;
  return { ...resetActors(state), lives, over: lives <= 0 };
```
2. Nutze `resetActors` (Karte 75).

## Test
`node --test games/labyrinth/test/k77-lj-collide.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit a2cc905, 83s – Die `collide`-Funktion wurde ersetzt. Sie prüft ob Jäger den Spieler treffen, gibt bei verängstigt (+200 je Jäger, Jäger nach Hause) und sonst ein Leben ab mit Reset der Figuren.

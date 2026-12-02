---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 6
von: mensch
erstellt: 2026-11-27
---
## Ziel
Tipp-Maulwurf: Löcher, Maulwürfe, Zeitbalken und Wörter werden gezeichnet.

## Schritte
Datei: `games/tipp-maulwurf/src/render.js` · Funktion: `drawField(ctx, state)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k58-tm-draw-field.test.js` (nur lesen).
1. Ersetze in `drawField` nur die Zeile `throw new Error('TODO k58');` durch:
```js
  ctx.fillStyle = '#05001a';
  ctx.fillRect(0, 0, W, H);
  for (let h = 0; h < 9; h++) {
    const { x, y } = holePos(h);
    ctx.fillStyle = '#2a1050';
    ctx.fillRect(x, y + HOLE_H - 30, HOLE_W, 30);
    const m = state.moles.find((k) => k.hole === h);
    if (!m) continue;
    ctx.fillStyle = m.hole === state.target ? '#ff9f1c' : '#a0522d';
    ctx.fillRect(x + 40, y + 30, HOLE_W - 80, HOLE_H - 50);
    ctx.fillStyle = '#00e5ff';
    ctx.fillRect(x, y + HOLE_H + 4, (HOLE_W * m.left) / m.time, 6);
    drawWord(ctx, m, x + HOLE_W / 2, y + 20);
  }
```
2. Nutze `holePos` aus moles.js (Karte 42) und `drawWord` (Karte 57).

## Test
`node --test games/tipp-maulwurf/test/k58-tm-draw-field.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit dd26e4b, 136s – Die `drawField`-Funktion wurde implementiert – Hintergrund, 9 Löcher mit grauen Balken, Maulwürfe (orange wenn target, sonst braun), Zeitbalken und Wörter werden gezeichnet.

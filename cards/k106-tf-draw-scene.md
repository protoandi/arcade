---
status: getestet
projekt: arcade
prio: 2
sprint: 2
stufe: 1
schaetzung: 5
von: mensch
erstellt: 2026-12-02
---
## Ziel
Tropfenfang: Hintergrund, Eimer und Tropfen werden gezeichnet.

## Schritte
Datei: `games/tropfenfang/src/render.js` · Funktion: `drawScene(ctx, state)` · Erwartete Werte stehen in `games/tropfenfang/test/k106-tf-draw-scene.test.js` (nur lesen).
1. Ersetze in `drawScene` nur die Zeile `throw new Error('TODO k106');` durch:
```js
  ctx.fillStyle = '#05001a';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ff00e6';
  ctx.fillRect(state.bucket.x, BUCKET_Y, BUCKET_W, BUCKET_H);
  for (const d of state.drops) {
    ctx.fillStyle = FARBE[d.kind];
    ctx.fillRect(d.x - DROP_R, d.y - DROP_R, DROP_R * 2, DROP_R * 2);
  }
```

## Test
`node --test games/tropfenfang/test/k106-tf-draw-scene.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi

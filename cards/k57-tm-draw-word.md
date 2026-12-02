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
Tipp-Maulwurf: Das Wort am Maulwurf zeigt, was schon getippt ist.

## Schritte
Datei: `games/tipp-maulwurf/src/render.js` · Funktion: `drawWord(ctx, mole, x, y)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k57-tm-draw-word.test.js` (nur lesen).
1. Ersetze in `drawWord` nur die Zeile `throw new Error('TODO k57');` durch:
```js
  let n = 0;
  while (n < mole.typed.length && mole.typed[n] === mole.word[n]) n++;
  const parts = [[mole.typed.slice(0, n), '#39ff14'], [mole.typed.slice(n), '#ff2e63'], [mole.word.slice(mole.typed.length), '#ffffff']];
  ctx.font = 'bold 24px monospace';
  ctx.textAlign = 'left';
  let cx = x - ctx.measureText(mole.word).width / 2;
  for (const [text, color] of parts) {
    if (!text) continue;
    ctx.fillStyle = color;
    ctx.fillText(text, cx, y);
    cx += ctx.measureText(text).width;
  }
```

## Test
`node --test games/tipp-maulwurf/test/k57-tm-draw-word.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 2b8bcee, 70s – Die `drawWord`-Funktion wurde ersetzt. Sie zeigt jetzt das korrekt getippte Teil grün, falsches tippen rot, und den Rest des Worts weiß an, zentriert um die gegebene x-Position.

// typing.js – Tippen: Ziel finden, Buchstabe prüfen, Treffer, Fehlschlag, Korrektur. Abhängig: config.js, level.js
import { WORDS_PER_LEVEL } from './config.js';
import { levelParams } from './level.js';

// Loch des ersten Maulwurfs, dessen Wort mit ch beginnt, sonst -1
export function findTarget(moles, ch) {
  const m = moles.find((x) => x.word[0] === ch);
  return m ? m.hole : -1;
}

// Buchstabe an das Getippte hängen. ok = alles bisher richtig. Arcade: falscher Buchstabe → mole null (taucht ab)
export function addChar(mole, ch, mode) {
  const ok = mole.word.startsWith(mole.typed + ch);
  if (!ok && mode === 'arcade') return { mole: null, ok: false };
  return { mole: { ...mole, typed: mole.typed + ch }, ok };
}

// Punkte für ein fertiges Wort: Länge × Level, ab Serie 5 doppelt, ab 10 dreifach …
export function scoreFor(word, lvl, streak) {
  return word.length * lvl * (1 + Math.floor(streak / 5));
}

// Maulwurf im Loch hole taucht ab: Arcade kostet ein Leben, Serie endet
export function missMole(state, hole) {
  const lives = state.mode === 'arcade' ? state.lives - 1 : state.lives;
  return { ...state, moles: state.moles.filter((m) => m.hole !== hole), target: state.target === hole ? -1 : state.target,
           lives, streak: 0, over: lives <= 0 };
}

// Wort im Loch hole fertig: Maulwurf weg, Punkte, Serie +1, alle 10 Wörter ein Level höher
export function completeWord(state, hole) {
  const mole = state.moles.find((m) => m.hole === hole);
  const p = levelParams(state.stufe, state.level);
  const correct = state.correct + 1;
  return { ...state, moles: state.moles.filter((m) => m.hole !== hole), target: -1, correct,
           score: state.score + scoreFor(mole.word, p.lvl, state.streak), streak: state.streak + 1,
           level: 1 + Math.floor(correct / WORDS_PER_LEVEL) };
}

// Eine Taste ch verarbeiten (ganzer Ablauf)
export function typeChar(state, ch) {
  throw new Error('TODO k51');
}

// Übung: letzten Buchstaben löschen; ist nichts mehr getippt, ist kein Maulwurf mehr gewählt
export function backspace(state) {
  throw new Error('TODO k52');
}

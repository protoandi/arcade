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
  if (state.over) return state;
  const hole = state.target >= 0 ? state.target : findTarget(state.moles, ch);
  if (hole < 0) return { ...state, errors: state.errors + 1, streak: 0 };
  const r = addChar(state.moles.find((m) => m.hole === hole), ch, state.mode);
  const s = { ...state, errors: state.errors + (r.ok ? 0 : 1), chars: state.chars + (r.ok ? 1 : 0), streak: r.ok ? state.streak : 0 };
  if (!r.mole) return missMole(s, hole);
  const moles = s.moles.map((m) => (m.hole === hole ? r.mole : m));
  if (r.mole.typed === r.mole.word) return completeWord({ ...s, moles }, hole);
  return { ...s, moles, target: hole };
}

// Übung: letzten Buchstaben löschen; ist nichts mehr getippt, ist kein Maulwurf mehr gewählt
export function backspace(state) {
  if (state.mode !== 'uebung' || state.target < 0) return state;
  const moles = state.moles.map((m) => (m.hole === state.target ? { ...m, typed: m.typed.slice(0, -1) } : m));
  const m = moles.find((x) => x.hole === state.target);
  return { ...state, moles, target: m.typed === '' ? -1 : state.target };
}

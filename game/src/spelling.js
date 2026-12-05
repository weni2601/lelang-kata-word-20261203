// LELANG KATA — fase mengeja (1 tugas: susun kata, kirim, hitung hasil).
import { MIN_WORD_LEN } from './config.js';
import { isValidWord, wordScore } from './words.js';
import { rivalTotal } from './rivals.js';

// Pindah satu huruf antara rak dan kata yang sedang disusun.
export function toggleLetter(state, rackIndex) {
  const spell = state.spell;
  if (state.phase !== 'spell' || spell.submitted) return;
  const letter = spell.rack[rackIndex];
  if (letter === undefined) return;
  spell.rack.splice(rackIndex, 1);
  spell.current.push(letter);
  spell.feedback = '';
}

// Kembalikan huruf terakhir dari kata ke rak.
export function undoLetter(state) {
  const spell = state.spell;
  if (state.phase !== 'spell' || spell.submitted) return;
  const letter = spell.current.pop();
  if (letter !== undefined) spell.rack.push(letter);
  spell.feedback = '';
}

// Kirim kata: validasi, skor, hitung rival, masuk fase hasil.
export function submitWord(state) {
  const spell = state.spell;
  if (state.phase !== 'spell' || spell.submitted) return;
  const word = spell.current.join('');
  if (word.length < MIN_WORD_LEN) {
    spell.feedback = `Kata minimal ${MIN_WORD_LEN} huruf.`;
    return;
  }
  if (!isValidWord(word)) {
    spell.feedback = `"${word}" bukan kata valid — coba lagi.`;
    return;
  }
  finishSpelling(state, word);
}

// Waktu habis: kirim kata yang ada bila valid, kalau tidak skor kata 0.
export function timeUp(state) {
  const spell = state.spell;
  if (state.phase !== 'spell' || spell.submitted) return;
  const word = spell.current.join('');
  if (word.length >= MIN_WORD_LEN && isValidWord(word)) {
    finishSpelling(state, word);
  } else {
    finishSpelling(state, null);
  }
}

// Hitung semua skor dan masuk fase hasil.
export function finishSpelling(state, word) {
  const spell = state.spell;
  spell.submitted = word;
  const wordPoints = word ? wordScore(word) : 0;
  const coinBonus = Math.floor(state.coins.player / 10);
  const playerTotal = wordPoints + coinBonus;
  const rivals = [
    { id: 'rani', name: 'Rani', ...rivalTotal(state.rack.rani, state.coins.rani) },
    { id: 'bimo', name: 'Bimo', ...rivalTotal(state.rack.bimo, state.coins.bimo) },
  ];
  const all = [
    { id: 'player', name: 'Kamu', word, wordScore: wordPoints, coinBonus, total: playerTotal },
    ...rivals,
  ].sort((a, b) => b.total - a.total);
  const rank = all.findIndex((e) => e.id === 'player') + 1;
  state.result = { playerWord: word, wordPoints, coinBonus, playerTotal, rivals, rank, board: all };
  // Akumulasi skor pertandingan best-of-3.
  state.totals.player += playerTotal;
  state.totals.rani += rivals[0].total;
  state.totals.bimo += rivals[1].total;
  state.roundResults.push({ round: state.round, player: playerTotal, rani: rivals[0].total, bimo: rivals[1].total });
  state.phase = 'result';
}

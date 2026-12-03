// LELANG KATA — AI rival (1 tugas: apa yang dilakukan Rani & Bimo).
import { bestWord, wordScore } from './words.js';

// Kata terbaik yang bisa dieja rival dari raknya (dipakai di hasil akhir).
export function rivalBestWord(rack) {
  const word = bestWord(rack);
  if (!word) return { word: null, score: 0 };
  return { word, score: wordScore(word) };
}

// Total rival: skor kata + bonus koin sisa (koin / 10, dibulatkan ke bawah).
export function rivalTotal(rack, coins) {
  const { word, score } = rivalBestWord(rack);
  const bonus = Math.floor(coins / 10);
  return { word, wordScore: score, coinBonus: bonus, total: score + bonus };
}

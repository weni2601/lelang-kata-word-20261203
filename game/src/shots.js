// LELANG KATA — staging deterministik untuk screenshot (1 tugas: keadaan ?shot=).
// Tiap shot adalah keadaan TETAP (bukan dari RNG) supaya screenshot bisa
// direproduksi persis setiap kali halaman dimuat dengan ?shot= yang sama.
import { LOT_COUNT } from './config.js';

export function stageShot(state, name) {
  state.shot = name;
  // Pertandingan best-of-3: semua shot membawa keadaan ronde.
  state.round = 1;
  state.totalRounds = 3;
  state.totals = { player: 0, rani: 0, bimo: 0 };
  state.roundResults = [];
  if (name === 'cover') {
    // Lelang berjalan: lot ke-4, huruf S, harga 25, Rani memimpin.
    state.phase = 'auction';
    state.lots = ['A', 'N', 'J', 'S', 'E', 'R', 'T'];
    state.lotIndex = 3;
    state.lot = { letter: 'S', price: 25, leader: 'rani', closed: false };
    state.coins = { player: 90, rani: 85, bimo: 80 };
    state.rack = { player: ['A', 'N', 'J'], rani: ['T', 'I'], bimo: ['K', 'U'] };
    state.log = [
      'Lot 1/7: Rani memenangkan huruf A seharga 15.',
      'Lot 2/7: Kamu memenangkan huruf N seharga 10.',
      'Lot 3/7: Bimo memenangkan huruf J seharga 20.',
      'Lot 4/7: huruf S dilelang, harga awal 5.',
      'Rani menawar 25!',
    ];
    state.feedback = '';
  } else if (name === 'howto') {
    state.phase = 'title';
  } else if (name === 'spell') {
    // Mengeja: rak penuh, kata SENJA sudah disusun, skor pratinjau terlihat.
    state.phase = 'spell';
    state.coins = { player: 75, rani: 60, bimo: 80 };
    state.rack = { player: ['S', 'E', 'N', 'J', 'A', 'R', 'I'], rani: ['T', 'I'], bimo: ['K', 'U'] };
    state.spell = {
      rack: ['R', 'I'],
      current: ['S', 'E', 'N', 'J', 'A'],
      secondsLeft: 42,
      submitted: null,
      feedback: '',
    };
    state.log = ['Fase mengeja: susun kata valid dari hurufmu!'];
  } else if (name === 'result') {
    // Akhir ronde: SENJA menang, rincian skor + peringkat terlihat.
    state.phase = 'result';
    state.coins = { player: 75, rani: 60, bimo: 80 };
    // Ronde 1 dari best-of-3: kumulatif sama dengan hasil ronde ini.
    state.totals = { player: 23, rani: 10, bimo: 13 };
    state.roundResults = [{ round: 1, player: 23, rani: 10, bimo: 13 }];
    state.result = {
      playerWord: 'SENJA',
      wordPoints: 16,
      coinBonus: 7,
      playerTotal: 23,
      rivals: [
        { id: 'rani', name: 'Rani', word: 'TARI', wordScore: 4, coinBonus: 6, total: 10 },
        { id: 'bimo', name: 'Bimo', word: 'KAU', wordScore: 5, coinBonus: 8, total: 13 },
      ],
      rank: 1,
      board: [
        { id: 'player', name: 'Kamu', word: 'SENJA', wordScore: 16, coinBonus: 7, total: 23 },
        { id: 'bimo', name: 'Bimo', word: 'KAU', wordScore: 5, coinBonus: 8, total: 13 },
        { id: 'rani', name: 'Rani', word: 'TARI', wordScore: 4, coinBonus: 6, total: 10 },
      ],
    };
    state.log = ['Ronde selesai!'];
  }
}

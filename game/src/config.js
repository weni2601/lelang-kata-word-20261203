// LELANG KATA — konfigurasi permainan (1 tugas: semua konstanta di satu tempat).
export const W = 1280;
export const H = 720;

export const START_COINS = 100;
export const LOT_COUNT = 7;
export const ROUND_COUNT = 3; // best-of-3: tiga ronde, skor kumulatif menentukan juara
export const START_PRICE = 5;
export const BID_STEP = 5;
export const MAX_PRICE = 60;
export const SPELL_SECONDS = 60;
export const MIN_WORD_LEN = 3;

export const RIVALS = [
  { id: 'rani', name: 'Rani', color: '#E4572E' },
  { id: 'bimo', name: 'Bimo', color: '#7B5EA7' },
];

// Poin per huruf (huruf langka bernilai tinggi).
export const LETTER_POINTS = {
  A: 1, B: 2, C: 3, D: 2, E: 1, F: 4, G: 2, H: 3, I: 1, J: 4,
  K: 2, L: 2, M: 2, N: 1, O: 2, P: 2, R: 1, S: 1, T: 1, U: 2,
  V: 5, W: 3, Y: 3, Z: 8,
};

// Kantong huruf: jumlah salinan tiap huruf (huruf umum lebih sering muncul).
export const BAG = {
  A: 9, E: 7, I: 9, O: 5, U: 7, N: 8, T: 7, S: 7, R: 7, K: 6,
  M: 6, L: 5, D: 5, P: 5, B: 5, G: 4, H: 4, Y: 3, C: 3, W: 3,
  J: 2, F: 2, V: 1, Z: 1,
};

export const COLORS = {
  bg: '#0F3D3E',
  bg2: '#14655A',
  panel: '#FFF6E0',
  panel2: '#FFEFC4',
  ink: '#22302B',
  muted: '#5B6B64',
  gold: '#F2B705',
  goldDark: '#C78F00',
  red: '#E4572E',
  green: '#2E933C',
  purple: '#7B5EA7',
  blue: '#2E6FB7',
  teal: '#7FC8BC',
  white: '#FFFFFF',
};

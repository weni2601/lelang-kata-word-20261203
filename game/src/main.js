// LELANG KATA — titik masuk game (1 tugas: bootstrap + loop + fase).
import { LOT_COUNT, ROUND_COUNT, SPELL_SECONDS, START_COINS, W, H } from './config.js';
import { mulberry32 } from './random.js';
import { closeLot, drawLots, playerBid, playerPass, startLot } from './auction.js';
import { submitWord, timeUp, toggleLetter, undoLetter } from './spelling.js';
import { render } from './render.js';
import { attachInput } from './input.js';
import { beep, setMuted, sfx } from './audio.js';
import { stageShot } from './shots.js';
import { bestWord } from './words.js';

const params = new URLSearchParams(location.search);
const seed = Number.parseInt(params.get('seed') ?? '7', 10) || 7;
const shotName = params.get('shot');

// Keadaan permainan.
const state = {
  seed,
  rng: mulberry32(seed),
  phase: 'title',
  spellSeconds: SPELL_SECONDS,
  coins: { player: START_COINS, rani: START_COINS, bimo: START_COINS },
  rack: { player: [], rani: [], bimo: [] },
  lots: [],
  lotIndex: 0,
  lot: { letter: '?', price: 5, leader: null, closed: false },
  raisesThisLot: { rani: 0, bimo: 0 },
  log: [],
  feedback: '',
  spell: null,
  result: null,
  shot: null,
  muted: false,
  // Pertandingan best-of-3: skor kumulatif tiga ronde menentukan juara.
  round: 1,
  totalRounds: ROUND_COUNT,
  totals: { player: 0, rani: 0, bimo: 0 },
  roundResults: [],
};

// Mulai ronde lelang baru.
function startGame() {
  state.rng = mulberry32(state.seed);
  state.round = 1;
  state.totals = { player: 0, rani: 0, bimo: 0 };
  state.roundResults = [];
  state.phase = 'auction';
  state.coins = { player: START_COINS, rani: START_COINS, bimo: START_COINS };
  state.rack = { player: [], rani: [], bimo: [] };
  state.lots = drawLots(state.rng);
  state.lotIndex = 0;
  state.log = [];
  state.feedback = '';
  state.spell = null;
  state.result = null;
  startLot(state);
}

// Ronde berikutnya dalam pertandingan best-of-3. RNG dilanjutkan (bukan
// di-reset) supaya tiap ronde mendapat lot berbeda tapi tetap deterministik
// per seed; skor kumulatif dipertahankan.
function nextRound() {
  state.round += 1;
  state.phase = 'auction';
  state.coins = { player: START_COINS, rani: START_COINS, bimo: START_COINS };
  state.rack = { player: [], rani: [], bimo: [] };
  state.lots = drawLots(state.rng);
  state.lotIndex = 0;
  state.log = [];
  state.feedback = '';
  state.spell = null;
  state.result = null;
  startLot(state);
}

// Aksi dari klik tombol / keyboard.
function onHit(id) {
  if (id === 'start') {
    sfx.click();
    startGame();
    return;
  }
  if (id === 'again') {
    sfx.click();
    // Di akhir ronde 1–2 lanjut ke ronde berikut; di akhir ronde 3 mulai
    // pertandingan baru.
    if (state.round < state.totalRounds) nextRound();
    else startGame();
    return;
  }
  if (state.phase === 'auction') {
    if (id === 'bid') { sfx.bid(); playerBid(state); }
    else if (id === 'pass') { sfx.click(); playerPass(state); }
  } else if (state.phase === 'spell') {
    if (id === 'submit') { sfx.submit(); submitWord(state); }
    else if (id === 'undo') { sfx.click(); undoLetter(state); }
    else if (id.startsWith('rack:')) { sfx.click(); toggleLetter(state, Number(id.slice(5))); }
    else if (id.startsWith('word:')) { sfx.click(); undoLetter(state); }
  }
}

function onKey(key) {
  if (key === 'm') {
    state.muted = !state.muted;
    setMuted(state.muted);
    return;
  }
  if (state.phase === 'title' && (key === ' ' || key === 'enter')) { onHit('start'); return; }
  if (state.phase === 'auction') {
    if (key === 'b') onHit('bid');
    else if (key === 'p') onHit('pass');
  } else if (state.phase === 'spell') {
    if (key === 'enter') onHit('submit');
    else if (key === 'backspace') onHit('undo');
  } else if (state.phase === 'result' && key === 'enter') {
    onHit('again');
  }
}

// Siapkan canvas + input + loop.
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const hits = [];
attachInput(canvas, { hits, onHit, onKey });

if (shotName) {
  stageShot(state, shotName);
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  // Hitung mundur fase mengeja (mode live saja; shot memakai waktu tetap).
  if (state.phase === 'spell' && !state.shot && state.spell && !state.spell.submitted) {
    state.spell.secondsLeft -= dt;
    if (state.spell.secondsLeft <= 0) {
      state.spell.secondsLeft = 0;
      timeUp(state);
    }
  }
  render(ctx, state, hits);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Hook untuk play-test otomatis (bukan bagian gameplay).
window.__game = { state, hits, startGame, nextRound, onHit, onKey, bestWord };

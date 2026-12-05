// LELANG KATA — mesin lelang (1 tugas: semua aturan lelang huruf).
import { BAG, BID_STEP, LOT_COUNT, MAX_PRICE, RIVALS, START_PRICE } from './config.js';
import { LETTER_POINTS } from './config.js';
import { bestWord } from './words.js';
import { shuffle } from './random.js';

// Kocok kantong huruf dan ambil 7 lot untuk satu ronde (deterministik per seed).
export function drawLots(rng) {
  const bag = [];
  for (const [letter, count] of Object.entries(BAG)) {
    for (let i = 0; i < count; i++) bag.push(letter);
  }
  return shuffle(rng, bag).slice(0, LOT_COUNT);
}

// Nilai sebuah huruf untuk AI rival (poin huruf + sedikit acak).
export function rivalWillRaise(state, rival) {
  const lot = state.lot;
  const coins = state.coins[rival.id];
  if (coins < lot.price + BID_STEP) return false;
  if (lot.price >= MAX_PRICE) return false;
  if ((state.raisesThisLot[rival.id] ?? 0) >= 2) return false;
  const value = LETTER_POINTS[lot.letter] ?? 1;
  const eagerness = value >= 3 ? 0.75 : 0.4;
  return state.rng() < eagerness;
}

// Satu rival menawar (dipanggil berurutan setelah aksi pemain).
export function rivalsRespond(state) {
  for (const rival of RIVALS) {
    if (state.lot.leader === rival.id) continue;
    if (rivalWillRaise(state, rival)) {
      state.lot.price += BID_STEP;
      state.lot.leader = rival.id;
      state.raisesThisLot[rival.id] = (state.raisesThisLot[rival.id] ?? 0) + 1;
      pushLog(state, `${rival.name} menawar ${state.lot.price}!`);
    }
  }
}

// Pemain menawar: harga naik, lalu rival merespons.
export function playerBid(state) {
  const lot = state.lot;
  if (state.phase !== 'auction' || lot.closed) return;
  if (state.coins.player < lot.price + BID_STEP) {
    state.feedback = 'Koin tidak cukup untuk menawar!';
    return;
  }
  state.feedback = '';
  lot.price += BID_STEP;
  lot.leader = 'player';
  pushLog(state, `Kamu menawar ${lot.price}.`);
  rivalsRespond(state);
}

// Pemain lewat: rival dapat satu kesempatan terakhir menawar.
export function playerPass(state) {
  const lot = state.lot;
  if (state.phase !== 'auction' || lot.closed) return;
  const leaderBefore = lot.leader;
  rivalsRespond(state);
  if (lot.leader !== leaderBefore && lot.leader !== 'player') {
    pushLog(state, 'Giliranmu lagi — tawar atau lewat.');
    return;
  }
  closeLot(state);
}

// Tutup lot: pemenang membayar dan mendapat huruf, lalu lot berikut / fase eja.
export function closeLot(state) {
  const lot = state.lot;
  lot.closed = true;
  if (lot.leader) {
    state.coins[lot.leader] -= lot.price;
    state.rack[lot.leader].push(lot.letter);
    const who = lot.leader === 'player' ? 'Kamu' : RIVALS.find((r) => r.id === lot.leader).name;
    pushLog(state, `${who} memenangkan huruf ${lot.letter} seharga ${lot.price}.`);
  } else {
    pushLog(state, `Huruf ${lot.letter} tidak laku — dibuang.`);
  }
  state.lotIndex += 1;
  if (state.lotIndex >= LOT_COUNT) {
    startSpelling(state);
  } else {
    startLot(state);
  }
}

// Mulai satu lot baru.
export function startLot(state) {
  const letter = state.lots[state.lotIndex];
  state.lot = { letter, price: START_PRICE, leader: null, closed: false };
  state.raisesThisLot = { rani: 0, bimo: 0 };
  pushLog(state, `Lot ${state.lotIndex + 1}/${LOT_COUNT}: huruf ${letter} dilelang, harga awal ${START_PRICE}.`);
}

// Masuk fase mengeja (dipanggil otomatis setelah lot terakhir).
export function startSpelling(state) {
  state.phase = 'spell';
  state.spell = {
    rack: state.rack.player.slice(),
    current: [],
    secondsLeft: state.spellSeconds,
    submitted: null,
    feedback: '',
  };
  if (state.spell.rack.length === 0) {
    // Pemain tidak memenangkan huruf apa pun: beri 3 huruf hiburan.
    const extra = drawLots(state.rng).slice(0, 3);
    state.spell.rack = extra;
    pushLog(state, 'Kamu tidak memenangkan huruf — 3 huruf hiburan diberikan.');
  }
  // Pastikan rak SELALU bisa membentuk kata: tambah huruf satu per satu
  // sampai ada kata valid (maks 10 huruf total, supaya muat satu baris).
  // Jalan terakhir (hampir tidak mungkin): ganti 4 huruf terakhir dengan
  // K-A-M-U sehingga kata "KAMU" pasti bisa dieja.
  let added = 0;
  while (bestWord(state.spell.rack) === null && state.spell.rack.length < 10) {
    const extra = drawLots(state.rng).slice(0, 1);
    state.spell.rack = state.spell.rack.concat(extra);
    added++;
  }
  if (bestWord(state.spell.rack) === null) {
    state.spell.rack.splice(-4, 4, 'K', 'A', 'M', 'U');
  }
  if (added > 0) pushLog(state, `${added} huruf tambahan diberikan supaya bisa mengeja.`);
  // Jaminan yang sama untuk rival: rak mereka harus bisa membentuk kata,
  // supaya layar hasil tidak sepi (di v1 kedua rival sering 0 kata).
  for (const rival of RIVALS) {
    const rack = state.rack[rival.id];
    let addedRival = 0;
    while (bestWord(rack) === null && rack.length < 10) {
      rack.push(...drawLots(state.rng).slice(0, 1));
      addedRival++;
    }
    if (bestWord(rack) === null) rack.splice(-4, 4, 'K', 'A', 'M', 'U');
    if (addedRival > 0) pushLog(state, `${rival.name} mendapat ${addedRival} huruf tambahan supaya bisa mengeja.`);
  }
  pushLog(state, 'Fase mengeja: susun kata valid dari hurufmu!');
}

// Tambah baris log (maks 5 baris terakhir disimpan).
export function pushLog(state, line) {
  state.log.push(line);
  if (state.log.length > 5) state.log.splice(0, state.log.length - 5);
}
